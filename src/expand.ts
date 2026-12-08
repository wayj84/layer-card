import { bus, emit } from "./bus";
import type { Hass, LayerCardConfig } from "./types";
import { designFor, pageHeight } from "./layout";

/**
 * The workspace: a full-window, Photoshop-style editor. A tools bar on the left (Move, Hand, Zoom),
 * an options bar on top (zoom, fit, 100 %), the canvas on a dark pasteboard in the middle, and the
 * layers and properties on the right. It edits through the same bus as Home Assistant's preview.
 */

type WorkCard = HTMLElement & {
  hass?: Hass;
  setConfig(c: unknown): void;
  expanded?: boolean;
  preview?: boolean;
  zoom: number;
  fitZoom: number;
  zoomTo(s: number, x?: number, y?: number): void;
  zoomBy(f: number, x?: number, y?: number): void;
  panBy(dx: number, dy: number): void;
};
type WorkEditor = HTMLElement & { hass?: Hass; setConfig(c: unknown): void; workspace?: boolean; lovelace?: unknown };
type Tool = "move" | "hand" | "zoom";

let dialog: HTMLDialogElement | undefined;
let card: WorkCard | undefined;
let editor: WorkEditor | undefined;
let cleanup: (() => void) | undefined;

const STYLE = `
.lc-ws {
  width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0;
  padding: 0; border: none; border-radius: 0; background: #1e1e1e; color: #ddd;
  font: 13px var(--ha-font-family-body, Roboto, sans-serif);
}
.lc-ws::backdrop { background: rgba(0,0,0,.6); }
.lc-ws .ws { display: grid; height: 100%; grid-template-columns: 44px 1fr var(--lc-side, 400px); grid-template-rows: 40px 1fr 24px; }
.lc-ws .opts { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; padding: 0 10px;
  background: #323232; border-bottom: 1px solid #1a1a1a; }
.lc-ws .opts .title { font-weight: 500; margin-right: 12px; color: #fff; }
.lc-ws .opts .spacer { flex: 1; }
.lc-ws .pv { position: absolute; inset: 0; z-index: 50; background: rgba(20,20,20,.92); display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 14px; }
.lc-ws .pv-bar { display: flex; align-items: center; gap: 14px; color: #ddd; }
.lc-ws .pv-phone { position: relative; border: 10px solid #0b0b0b; border-radius: 34px; overflow: hidden; background: #000;
  box-shadow: 0 0 0 2px #444, 0 20px 60px rgba(0,0,0,.6); box-sizing: content-box; }
.lc-ws .pv-scroll { position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }
.lc-ws .pv-scroll::-webkit-scrollbar { display: none; }
.lc-ws .pv-scroll > layer-card { display: block; width: 100%; }
.lc-ws button { font: inherit; color: #ddd; background: #3c3c3c; border: 1px solid #222; border-radius: 4px;
  padding: 4px 10px; cursor: pointer; }
.lc-ws button:hover { background: #4a4a4a; }
.lc-ws button.primary { background: var(--primary-color, #03a9f4); color: #fff; border-color: transparent; }
.lc-ws .zoom-val { min-width: 52px; text-align: center; font-variant-numeric: tabular-nums; }
.lc-ws .tools { background: #323232; border-right: 1px solid #1a1a1a; display: flex; flex-direction: column;
  align-items: center; padding-top: 8px; gap: 4px; }
.lc-ws .tools button { width: 32px; height: 32px; padding: 0; font-size: 16px; background: transparent; border-color: transparent; }
.lc-ws .tools button.on { background: #555; border-color: #666; }
.lc-ws .view { position: relative; overflow: hidden; background: #262626; }
.lc-ws .view > layer-card { position: absolute; inset: 0; color: var(--primary-text-color, #212121); font-size: 14px; }
.lc-ws .view.hand, .lc-ws .view.hand * { cursor: grab !important; }
.lc-ws .view.panning, .lc-ws .view.panning * { cursor: grabbing !important; }
.lc-ws .view.zoom, .lc-ws .view.zoom * { cursor: zoom-in !important; }
.lc-ws .view.zoom.out, .lc-ws .view.zoom.out * { cursor: zoom-out !important; }
.lc-ws .side { grid-row: 2 / 4; grid-column: 3; overflow: auto; background: var(--card-background-color, #fff);
  color: var(--primary-text-color, #212121); border-left: 1px solid #1a1a1a; padding: 8px; }
.lc-ws .grip { grid-row: 2 / 4; grid-column: 3; justify-self: start; width: 8px; margin-left: -4px; z-index: 6;
  cursor: col-resize; touch-action: none; }
.lc-ws .grip:hover, .lc-ws .grip.on { background: var(--primary-color, #03a9f4); opacity: .6; }
.lc-ws .tools .sep { width: 24px; border-top: 1px solid #555; margin: 4px 0; }
.lc-ws .keys { position: absolute; inset: 0; z-index: 20; display: none; align-items: center; justify-content: center;
  background: rgba(0,0,0,.55); }
.lc-ws .keys.on { display: flex; }
.lc-ws .keys .sheet { background: #2b2b2b; color: #ddd; border: 1px solid #444; border-radius: 8px; padding: 16px 20px;
  max-width: 760px; max-height: 80vh; overflow: auto; box-shadow: 0 10px 40px rgba(0,0,0,.5); }
.lc-ws .keys h3 { margin: 0 0 10px; color: #fff; font-weight: 500; }
.lc-ws .keys .cols { columns: 2; column-gap: 28px; }
.lc-ws .keys .k { display: flex; justify-content: space-between; gap: 16px; padding: 3px 0; break-inside: avoid; }
.lc-ws .keys kbd { background: #444; border: 1px solid #555; border-bottom-width: 2px; border-radius: 4px; padding: 0 6px;
  font: 12px ui-monospace, monospace; color: #fff; white-space: nowrap; }
.lc-ws .mode-bar { position: absolute; left: 50%; top: 10px; translate: -50% 0; z-index: 5; display: none;
  background: #323232; border: 1px solid #555; border-radius: 6px; padding: 4px 6px 4px 12px; gap: 8px; align-items: center; }
.lc-ws .mode-bar.on { display: flex; }
.lc-ws .cond-toggle { position: absolute; right: 12px; top: 10px; z-index: 5; display: flex; align-items: center; gap: 8px;
  background: #323232; border: 1px solid #555; border-radius: 16px; padding: 4px 6px 4px 12px; cursor: pointer; user-select: none; }
.lc-ws .cond-toggle .sw { width: 30px; height: 16px; border-radius: 8px; background: #666; position: relative; transition: background .15s; }
.lc-ws .cond-toggle .sw::after { content: ""; position: absolute; left: 2px; top: 2px; width: 12px; height: 12px; border-radius: 50%;
  background: #fff; transition: left .15s; }
.lc-ws .cond-toggle.on .sw { background: var(--primary-color, #03a9f4); }
.lc-ws .cond-toggle.on .sw::after { left: 16px; }
.lc-ws .status { grid-column: 1 / 3; background: #323232; border-top: 1px solid #1a1a1a; display: flex;
  align-items: center; gap: 16px; padding: 0 10px; font-size: 12px; color: #aaa; }
`;

export function isExpandedOpen(): boolean {
  return !!dialog?.open;
}

export function setExpandedHass(hass: Hass | undefined): void {
  if (!hass) return;
  if (card) card.hass = hass;
  if (editor) editor.hass = hass;
}

export function closeExpanded(): void {
  dialog?.close();
}

/**
 * Opens the workspace. `host` is where it is placed in the page: inside Home Assistant's card editor, so
 * Home Assistant's own card editor and card picker in it can reach the dashboard and entity data they
 * look up through their ancestors. `lovelace` is the dashboard object the card picker needs.
 */
export function openExpanded(hass: Hass | undefined, host?: Node, lovelace?: unknown): void {
  const b = bus();
  if (!b.configJson || dialog?.open) return;
  dialog = document.createElement("dialog");
  dialog.className = "lc-ws";
  dialog.innerHTML = `<style>${STYLE}</style><div class="ws">
    <div class="opts">
      <span class="title">Layer Card</span>
      <button data-a="undo" title="Undo (Ctrl+Z)">↶</button>
      <button data-a="redo" title="Redo (Ctrl+Shift+Z)">↷</button>
      <span style="width:12px"></span>
      <button data-a="out" title="Zoom out (Ctrl -)">−</button>
      <span class="zoom-val">100%</span>
      <button data-a="in" title="Zoom in (Ctrl +)">+</button>
      <button data-a="fit" title="Fit on screen (Ctrl 0)">Fit</button>
      <button data-a="100" title="Actual pixels (Ctrl 1)">100%</button>
      <span class="spacer"></span>
      <button data-a="preview" title="Try it like on the device: scroll, tap, pinned layers">▶ Preview</button>
      <button data-a="keys" title="Keyboard shortcuts (?)">?</button>
      <button data-a="done" class="primary">Done</button>
    </div>
    <div class="tools">
      <button data-t="move" class="on" title="Move (V)">✥</button>
      <button data-t="hand" title="Hand (H, or hold Space)">✋</button>
      <button data-t="zoom" title="Zoom (Z, Alt to zoom out)">🔍</button>
      <span class="sep"></span>
      <button data-m="transform" title="Free Transform: slant and perspective (T or Ctrl+T)">⬚</button>
      <button data-m="crop" title="Crop (C)">⛶</button>
    </div>
    <div class="view"><div class="cond-toggle" title="On: layers show or hide by their conditions, as on the dashboard. Off: every layer shows, so you can edit them all."><span class="cond-text"></span><span class="sw"></span></div><div class="mode-bar"><span class="mode-text"></span><button data-a="mode-reset">Reset</button><button data-a="mode-done" class="primary">Done (Enter)</button></div>
      <div class="keys"><div class="sheet"><h3>Keyboard shortcuts</h3><div class="cols">${[
        ["Move tool", "V"], ["Hand tool", "H, or hold Space"], ["Zoom tool", "Z (Alt zooms out)"], ["Free Transform", "T or Ctrl+T"],
        ["Crop", "C"], ["Finish transform or crop", "Enter or Esc"], ["Zoom in / out", "Ctrl + / Ctrl −"], ["Fit on screen", "Ctrl 0"],
        ["Actual pixels", "Ctrl 1"], ["Zoom at the pointer", "Ctrl + wheel"], ["Scroll", "Wheel, Shift + wheel"],
        ["Undo / redo", "Ctrl Z / Ctrl Shift Z"], ["Copy / paste layers", "Ctrl C / Ctrl V"], ["Duplicate layer", "Ctrl D"],
        ["Delete layer", "Delete"], ["Nudge 1 px (10 with Shift)", "Arrow keys"], ["Select several", "Shift or Ctrl click"],
        ["Pick one layer of a group", "Alt click"], ["Keep proportions", "Shift + drag a corner"], ["Resize from the centre", "Alt + drag"],
        ["Snap rotation to 15°", "Shift + rotate"], ["Turn snapping off", "Hold Ctrl"], ["Layer menu", "Right-click"],
        ["Gradient: add a colour", "Click the gradient line"], ["Gradient: remove a colour", "Drag it off the line"], ["This list", "?"],
      ].map(([a, k]) => `<div class="k"><span>${a}</span><kbd>${k}</kbd></div>`).join("")}</div></div></div>
    </div>
    <div class="side"></div>
    <div class="grip" title="Drag to make the side panel wider or narrower"></div>
    <div class="status"><span class="st-zoom"></span><span class="st-hint">Space+drag pans · Ctrl+wheel zooms · wheel scrolls</span></div>
  </div>`;
  const view = dialog.querySelector(".view") as HTMLElement;
  const keys = dialog.querySelector(".keys") as HTMLElement;
  const cond = dialog.querySelector(".cond-toggle") as HTMLElement;
  const paintCond = () => {
    cond.classList.toggle("on", !b.showAll);
    (cond.querySelector(".cond-text") as HTMLElement).textContent = b.showAll ? "Conditions off: showing every layer" : "Conditions on";
  };
  paintCond();
  cond.addEventListener("pointerdown", (e) => e.stopPropagation(), true);
  cond.addEventListener("click", () => {
    b.showAll = !b.showAll;
    try {
      const v = JSON.parse(localStorage.getItem("layer-card-view") ?? "{}");
      localStorage.setItem("layer-card-view", JSON.stringify({ ...v, showAll: b.showAll }));
    } catch {
      /* private mode */
    }
    paintCond();
    emit("state");
  });
  const modeBar = dialog.querySelector(".mode-bar") as HTMLElement;
  keys.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    keys.classList.remove("on");
  }, true);
  const syncMode = () => {
    const m = b.mode;
    dialog?.querySelectorAll<HTMLElement>(".tools button[data-m]").forEach((el) => el.classList.toggle("on", el.dataset.m === m));
    modeBar.classList.toggle("on", m !== "move");
    const t = dialog?.querySelector(".mode-text") as HTMLElement | null;
    if (t) t.textContent = m === "transform" ? "Free Transform: drag corners for perspective, edge dots to slant" : m === "crop" ? "Crop: drag the edges in" : "";
  };
  b.addEventListener("state", syncMode);
  const setMode = (m: "move" | "transform" | "crop") => {
    if (m !== "move" && bus().selected < 0) m = "move";
    b.mode = m;
    dialog!.querySelectorAll<HTMLElement>(".tools button[data-m]").forEach((el) => el.classList.toggle("on", el.dataset.m === m));
    modeBar.classList.toggle("on", m !== "move");
    (dialog!.querySelector(".mode-text") as HTMLElement).textContent =
      m === "transform" ? "Free Transform: drag corners for perspective, edge dots to slant" : m === "crop" ? "Crop: drag the edges in" : "";
    emit("state");
  };
  dialog.querySelectorAll<HTMLElement>(".tools button[data-m]").forEach((el) =>
    el.addEventListener("click", () => setMode(b.mode === el.dataset.m ? "move" : (el.dataset.m as "transform"))),
  );
  const onSelect = () => {
    if (b.mode !== "move" && b.selected < 0) setMode("move");
  };
  b.addEventListener("select", onSelect);
  const zoomVal = dialog.querySelector(".zoom-val") as HTMLElement;
  const stZoom = dialog.querySelector(".st-zoom") as HTMLElement;

  card = document.createElement("layer-card") as WorkCard;
  card.expanded = true;
  card.preview = true;
  card.setConfig(JSON.parse(b.configJson));
  if (hass) card.hass = hass;
  view.appendChild(card);
  card.addEventListener("lc-zoom", (e) => {
    const pct = `${Math.round((e as CustomEvent<{ scale: number }>).detail.scale * 100)}%`;
    zoomVal.textContent = pct;
    stZoom.textContent = `Zoom ${pct}`;
  });

  editor = document.createElement("layer-card-editor") as WorkEditor;
  editor.workspace = true;
  if (lovelace) editor.lovelace = lovelace;
  if (hass) editor.hass = hass;
  editor.setConfig(JSON.parse(b.configJson));
  dialog.querySelector(".side")!.appendChild(editor);
  // The side panel's width: drag its left edge; remembered.
  const ws = dialog.querySelector(".ws") as HTMLElement;
  const grip = dialog.querySelector(".grip") as HTMLElement;
  const setSide = (w: number) => ws.style.setProperty("--lc-side", `${Math.round(Math.min(Math.max(w, 300), window.innerWidth - 360))}px`);
  const savedSide = Number(localStorage.getItem("layer-card-side"));
  if (savedSide) setSide(savedSide);
  grip.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    grip.setPointerCapture(e.pointerId);
    grip.classList.add("on");
    const move = (m: PointerEvent) => setSide(window.innerWidth - m.clientX);
    const up = () => {
      grip.classList.remove("on");
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", up);
      try {
        localStorage.setItem("layer-card-side", String(parseFloat(ws.style.getPropertyValue("--lc-side"))));
      } catch {
        /* private mode */
      }
      window.dispatchEvent(new Event("resize"));
    };
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", up);
  });

  // ---------- tools ----------
  let tool: Tool = "move";
  let space = false;
  let alt = false;
  const setTool = (t: Tool) => {
    tool = t;
    dialog!.querySelectorAll<HTMLElement>(".tools button").forEach((el) => el.classList.toggle("on", el.dataset.t === t));
    paintCursor();
  };
  const paintCursor = () => {
    const t = space ? "hand" : tool;
    view.classList.toggle("hand", t === "hand");
    view.classList.toggle("zoom", t === "zoom");
    view.classList.toggle("out", t === "zoom" && alt);
  };
  dialog.querySelectorAll<HTMLElement>(".tools button").forEach((el) =>
    el.addEventListener("click", () => setTool(el.dataset.t as Tool)),
  );
  const local = (e: { clientX: number; clientY: number }) => {
    const r = view.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };

  // Hand and zoom take the pointer before the layer handles see it.
  let pan: { x: number; y: number; id: number } | undefined;
  view.addEventListener(
    "pointerdown",
    (e) => {
      const t = space ? "hand" : tool;
      if (t === "move" && e.button !== 1) return;
      e.stopPropagation();
      e.preventDefault();
      if (t === "zoom" && e.button === 0) {
        const [x, y] = local(e);
        card!.zoomBy(e.altKey ? 1 / 1.5 : 1.5, x, y);
        return;
      }
      pan = { x: e.clientX, y: e.clientY, id: e.pointerId };
      view.setPointerCapture(e.pointerId);
      view.classList.add("panning");
    },
    true,
  );
  view.addEventListener("pointermove", (e) => {
    if (!pan || e.pointerId !== pan.id) return;
    card!.panBy(e.clientX - pan.x, e.clientY - pan.y);
    pan.x = e.clientX;
    pan.y = e.clientY;
  });
  const endPan = (e: PointerEvent) => {
    if (!pan || e.pointerId !== pan.id) return;
    pan = undefined;
    view.classList.remove("panning");
  };
  view.addEventListener("pointerup", endPan);
  view.addEventListener("pointercancel", endPan);
  view.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const [x, y] = local(e);
        card!.zoomBy(Math.exp(-e.deltaY * 0.0025), x, y);
      } else if (e.shiftKey) card!.panBy(-e.deltaY, 0);
      else card!.panBy(-e.deltaX, -e.deltaY);
    },
    { passive: false },
  );

  // ---------- options bar ----------
  const act = (a: string) => {
    if (a === "in") card!.zoomBy(1.25);
    else if (a === "out") card!.zoomBy(0.8);
    else if (a === "fit") card!.zoomTo(0);
    else if (a === "100") card!.zoomTo(1);
    else if (a === "undo") b.dispatchEvent(new CustomEvent("undo"));
    else if (a === "redo") b.dispatchEvent(new CustomEvent("redo"));
    else if (a === "done") dialog?.close();
    else if (a === "keys") keys.classList.toggle("on");
    else if (a === "preview") openPreview();
    else if (a === "mode-done") setMode("move");
    else if (a === "mode-reset") b.dispatchEvent(new CustomEvent("mode-reset", { detail: b.mode }));
  };
  dialog.querySelectorAll<HTMLElement>(".opts button, .mode-bar button").forEach((el) => el.addEventListener("click", () => act(el.dataset.a!)));

  // ---------- preview ----------
  let preview: HTMLElement | undefined;
  const closePreview = () => {
    preview?.remove();
    preview = undefined;
  };
  const openPreview = () => {
    closePreview();
    const cfg = JSON.parse(b.configJson ?? "{}") as LayerCardConfig;
    const lay = b.layout || "";
    const d = designFor(cfg, lay || undefined);
    // One screen of the layout, as big as fits.
    const pw = d?.width || 390;
    const ph = d ? pageHeight(d) : 700;
    const box = view.getBoundingClientRect();
    const k = Math.min((box.width - 80) / pw, (box.height - 110) / ph, 1.2);
    preview = document.createElement("div");
    preview.className = "pv";
    preview.innerHTML = `<div class="pv-bar"><span>Preview${lay ? `: ${(cfg.layouts ?? []).find((x) => x.id === lay)?.name ?? lay}` : ""} · scroll and tap like on the device</span><button class="primary">Done (Esc)</button></div>
      <div class="pv-phone" style="width:${Math.round(pw * k)}px;height:${Math.round(ph * k)}px"><div class="pv-scroll"></div></div>`;
    const pc = document.createElement("layer-card") as WorkCard & { forceLayout?: string };
    pc.forceLayout = lay;
    pc.setConfig({ ...cfg, fit: "width" });
    const h = (card as unknown as { _hass?: Hass } | undefined)?._hass;
    if (h) pc.hass = h;
    preview.querySelector(".pv-scroll")!.appendChild(pc);
    preview.querySelector("button")!.addEventListener("click", closePreview);
    preview.addEventListener("pointerdown", (e) => e.stopPropagation());
    preview.addEventListener("wheel", (e) => e.stopPropagation());
    view.appendChild(preview);
  };

  // ---------- keyboard ----------
  const typing = (e: KeyboardEvent) => {
    const t = e.composedPath()[0] as HTMLElement | undefined;
    return !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || !!t.closest?.(".cm-editor"));
  };
  const down = (e: KeyboardEvent) => {
    alt = e.altKey;
    if (preview) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closePreview();
      }
      return;
    }
    if (typing(e)) return;
    const k = e.key.toLowerCase();
    if (e.key === "?") {
      keys.classList.toggle("on");
      e.preventDefault();
      return;
    }
    if ((e.key === "Enter" || e.key === "Escape") && (b.mode !== "move" || keys.classList.contains("on"))) {
      e.preventDefault();
      e.stopPropagation();
      keys.classList.remove("on");
      setMode("move");
      return;
    }
    if ((e.ctrlKey || e.metaKey) && k === "t") {
      e.preventDefault();
      setMode(b.mode === "transform" ? "move" : "transform");
      return;
    }
    if (e.ctrlKey || e.metaKey) {
      const map: Record<string, string> = { "=": "in", "+": "in", "-": "out", "0": "fit", "1": "100" };
      if (map[k]) {
        e.preventDefault();
        e.stopPropagation();
        act(map[k]);
      }
      paintCursor();
      return;
    }
    if (e.key === " ") {
      if (!space) {
        space = true;
        paintCursor();
      }
      e.preventDefault();
      return;
    }
    if (k === "v") setTool("move");
    else if (k === "h") setTool("hand");
    else if (k === "z") setTool("zoom");
    else if (k === "t" && !e.altKey) setMode(b.mode === "transform" ? "move" : "transform");
    else if (k === "c" && !e.altKey) setMode(b.mode === "crop" ? "move" : "crop");
    paintCursor();
  };
  const up = (e: KeyboardEvent) => {
    alt = e.altKey;
    if (e.key === " ") space = false;
    paintCursor();
  };
  window.addEventListener("keydown", down, true);
  window.addEventListener("keyup", up, true);
  cleanup = () => {
    window.removeEventListener("keydown", down, true);
    window.removeEventListener("keyup", up, true);
    b.removeEventListener("select", onSelect);
    b.removeEventListener("state", syncMode);
    b.mode = "move";
  };

  dialog.addEventListener("cancel", (e) => {
    // Esc closes only when nothing else (such as a menu) wants it.
    if (preview) {
      e.preventDefault();
      return;
    }
    if (pan || b.mode !== "move" || keys.classList.contains("on") || (b as unknown as { modal?: boolean }).modal) e.preventDefault();
  });
  dialog.addEventListener("close", () => {
    const d = dialog;
    cleanup?.();
    cleanup = undefined;
    dialog = undefined;
    card = undefined;
    editor = undefined;
    d?.remove();
    b.dispatchEvent(new CustomEvent("state"));
  });
  // Changes from Home Assistant's editors inside are handled by the workspace; never let them reach
  // Home Assistant's own dialog, which would read them as the whole card's config.
  dialog.addEventListener("config-changed", (e) => e.stopPropagation());
  // Keys pressed in the workspace (Esc above all) must not reach Home Assistant's editor dialog behind it.
  dialog.addEventListener("keydown", (e) => e.stopPropagation());
  dialog.addEventListener("keyup", (e) => e.stopPropagation());
  (host ?? document.body).appendChild(dialog);
  dialog.showModal();
}
