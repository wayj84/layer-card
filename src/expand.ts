import { bus } from "./bus";
import type { Hass } from "./types";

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
.lc-ws .ws { display: grid; height: 100%; grid-template-columns: 44px 1fr 400px; grid-template-rows: 40px 1fr 24px; }
.lc-ws .opts { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; padding: 0 10px;
  background: #323232; border-bottom: 1px solid #1a1a1a; }
.lc-ws .opts .title { font-weight: 500; margin-right: 12px; color: #fff; }
.lc-ws .opts .spacer { flex: 1; }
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
      <button data-a="done" class="primary">Done</button>
    </div>
    <div class="tools">
      <button data-t="move" class="on" title="Move (V)">✥</button>
      <button data-t="hand" title="Hand (H, or hold Space)">✋</button>
      <button data-t="zoom" title="Zoom (Z, Alt to zoom out)">🔍</button>
    </div>
    <div class="view"></div>
    <div class="side"></div>
    <div class="status"><span class="st-zoom"></span><span class="st-hint">Space+drag pans · Ctrl+wheel zooms · wheel scrolls</span></div>
  </div>`;
  const view = dialog.querySelector(".view") as HTMLElement;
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
  };
  dialog.querySelectorAll<HTMLElement>(".opts button").forEach((el) => el.addEventListener("click", () => act(el.dataset.a!)));

  // ---------- keyboard ----------
  const typing = (e: KeyboardEvent) => {
    const t = e.composedPath()[0] as HTMLElement | undefined;
    return !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || !!t.closest?.(".cm-editor"));
  };
  const down = (e: KeyboardEvent) => {
    alt = e.altKey;
    if (typing(e)) return;
    const k = e.key.toLowerCase();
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
  };

  dialog.addEventListener("cancel", (e) => {
    // Esc closes only when nothing else (such as a menu) wants it.
    if (pan) e.preventDefault();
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
