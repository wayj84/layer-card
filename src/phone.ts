import { bus } from "./bus";
import { inLayout, inScene } from "./layout";
import type { Hass, LayerCardConfig, LayerConfig } from "./types";

/**
 * The workspace on a phone (v1.1): the canvas always in view and as wide as the screen, a slim top bar,
 * a bottom bar for a thumb (tabs with nothing selected; quick controls for the selected layer), and full
 * pages for the layers list, adding, and every setting. Nothing floats over the canvas.
 */

export const PHONE_CSS = `
.lc-ws .pm-btn, .lc-ws .p-title, .lc-ws .p-prev, .lc-ws .pbar, .lc-ws .pmenu, .lc-ws .pm-back, .lc-ws .p-head, .lc-ws .p-hint { display: none; }
.lc-ws.touch .view { touch-action: none; }
.lc-ws.touch { --lc-touch: 1.25; --lc-touch-hit: 1; }
/* Clear the iPhone's status bar and notch at the top, and use the height the browser really shows. */
.lc-ws.phone { --lc-st: var(--lc-safe-top, max(60px, calc(env(safe-area-inset-top, 0px) + 12px))); height: 100vh; height: 100dvh; }
.lc-ws.phone .ws { grid-template-columns: minmax(0, 1fr); grid-template-rows: 48px 1fr auto; position: relative;
  box-sizing: border-box; padding-top: var(--lc-st); background: #323232; }
.lc-ws.phone .tools, .lc-ws.phone .grip, .lc-ws.phone .status, .lc-ws.phone .menubar, .lc-ws.phone .opts .title,
.lc-ws.phone .opts .vsep, .lc-ws.phone .opts [data-a="in"], .lc-ws.phone .opts [data-a="out"], .lc-ws.phone .opts [data-a="100"],
.lc-ws.phone .opts [data-a="fit"], .lc-ws.phone .opts .zoom-val, .lc-ws.phone .opts .spacer,
.lc-ws.phone .opts .ver, .lc-ws.phone .nav, .lc-ws.phone .cond-toggle { display: none !important; }
.lc-ws.phone .opts { gap: 6px; padding: 0 8px; min-width: 0; }
.lc-ws.phone .pbar, .lc-ws.phone .view { min-width: 0; }
.lc-ws.phone .opts button { min-width: 38px; height: 36px; border-radius: 18px; padding: 0 10px; background: #3a3a3a; border: none; font-size: 16px; }
.lc-ws.phone .opts button.primary { background: var(--primary-color, #03a9f4); font-weight: 600; font-size: 14px; padding: 0 14px; }
.lc-ws.phone .pm-btn, .lc-ws.phone .p-prev { display: inline-block; }
.lc-ws.phone .p-title { display: block; flex: 1; min-width: 0; text-align: center; font-weight: 600; font-size: 15px; color: #fff;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lc-ws.phone .view { grid-row: 2; grid-column: 1; }
/* Pages: the layers list, adding, every setting. They cover the canvas and the bottom bar. */
.lc-ws.phone .side { position: absolute; left: 0; right: 0; top: 100%; bottom: auto; height: calc(100% - 48px - var(--lc-st)); z-index: 40;
  border-left: none; transition: top .2s ease; }
.lc-ws.phone.page-open .side { top: calc(48px + var(--lc-st)); }
.lc-ws.phone .p-head { display: flex; align-items: center; gap: 8px; height: 48px; flex: none; padding: 0 8px; border-bottom: 1px solid #1a1a1a; }
.lc-ws .p-head button { height: 36px; border-radius: 18px; border: none; background: #3a3a3a; padding: 0 14px; font-size: 15px; }
.lc-ws .p-head .p-ht { flex: 1; text-align: center; font-weight: 600; font-size: 16px; color: #fff; margin-right: 60px; }
/* The bottom bar. */
.lc-ws.phone .pbar { display: block; grid-row: 3; grid-column: 1; background: #1f1f1f; border-top: 1px solid #333; z-index: 31;
  padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); }
.lc-ws .p-tabs, .lc-ws .p-acts { display: flex; justify-content: space-around; }
.lc-ws .p-tabs button, .lc-ws .p-acts button { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; background: transparent;
  border: none; border-radius: 10px; font-size: 11px; color: #aaa; padding: 6px 0; min-height: 50px; }
.lc-ws .p-tabs .ic, .lc-ws .p-acts .ic { font-size: 21px; line-height: 22px; }
.lc-ws .p-acts button.on { color: var(--primary-color, #03a9f4); }
.lc-ws .p-acts button:disabled { opacity: .35; }
.lc-ws .p-sel { display: none; }
.lc-ws.has-sel .p-sel { display: block; }
.lc-ws.has-sel .p-tabs { display: none; }
.lc-ws .p-chips { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 2px 0 8px; }
.lc-ws .p-chips::-webkit-scrollbar { display: none; }
.lc-ws .p-chips button { flex: none; height: 34px; border-radius: 17px; padding: 0 14px; border: none; background: #333; font-size: 14px; color: #ddd; }
.lc-ws .p-chips button.on { background: var(--primary-color, #03a9f4); color: #fff; }
.lc-ws .p-strip { background: #2a2a2a; border-radius: 16px; padding: 12px; margin-bottom: 6px; display: flex; flex-direction: column; gap: 10px; }
.lc-ws .p-strip .lbl { font-size: 11px; color: #9a9a9a; text-transform: uppercase; letter-spacing: .05em; }
.lc-ws .p-strip .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.lc-ws .p-strip .num { flex: 1; min-width: 70px; background: #383838; border-radius: 10px; height: 40px; display: flex; align-items: center;
  justify-content: space-between; padding: 0 10px; font-variant-numeric: tabular-nums; }
.lc-ws .p-strip .num small { color: #9a9a9a; }
.lc-ws .p-strip .num b { font-weight: 600; color: #fff; }
.lc-ws .p-strip .pb { min-width: 44px; height: 40px; border-radius: 10px; border: none; background: #444; font-size: 17px; padding: 0 10px; }
.lc-ws .p-strip .pb.on { background: var(--primary-color, #03a9f4); color: #fff; }
.lc-ws .p-strip .pb.wide { flex: 1; font-size: 14px; }
.lc-ws .p-strip input[type="range"] { width: 100%; height: 30px; accent-color: var(--primary-color, #03a9f4); }
.lc-ws .p-strip .sw { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.lc-ws .p-strip .sw button { width: 34px; height: 34px; border-radius: 17px; border: 2px solid #2a2a2a; padding: 0; box-shadow: 0 0 0 1px #555; }
.lc-ws .p-strip .sw button.on { border-color: #fff; }
.lc-ws .p-strip .sw label { width: 34px; height: 34px; border-radius: 17px; overflow: hidden; position: relative;
  background: conic-gradient(red, yellow, lime, cyan, blue, magenta, red); box-shadow: 0 0 0 1px #555; }
.lc-ws .p-strip .sw input[type="color"] { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; }
.lc-ws .p-strip .ent { flex: 1; min-width: 0; }
.lc-ws .p-strip select { flex: 1; height: 40px; border-radius: 10px; background: #383838; color: #eee; border: none; font-size: 15px; padding: 0 8px; }
.lc-ws .p-strip .muted { color: #9a9a9a; font-size: 13px; }
.lc-ws.phone .p-hint { display: block; position: absolute; left: 50%; top: calc(58px + var(--lc-st)); translate: -50% 0; z-index: 35; pointer-events: none;
  background: rgba(0,0,0,.78); color: #fff; padding: 7px 14px; border-radius: 16px; font-size: 13px; white-space: nowrap;
  opacity: 0; transition: opacity .3s; }
.lc-ws.phone .p-hint.on { opacity: 1; }
/* The ⋯ menu. */
.lc-ws.phone .pm-back.on { display: block; position: absolute; inset: 0; z-index: 70; background: rgba(0,0,0,.5); }
.lc-ws.phone .pmenu.on { display: flex; flex-direction: column; position: absolute; left: 0; top: 0; bottom: 0; width: min(300px, 84vw); z-index: 71; padding-top: calc(8px + var(--lc-st)) !important;
  background: #2b2b2b; overflow-y: auto; box-shadow: 10px 0 30px rgba(0,0,0,.5); padding: 8px 0 20px; }
.lc-ws .pmenu h4 { margin: 12px 16px 4px; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: #888; font-weight: 600; }
.lc-ws .pmenu button { background: transparent; border: none; border-radius: 0; text-align: left; padding: 12px 16px; font-size: 15px;
  display: flex; justify-content: space-between; }
.lc-ws .pmenu button .k { display: none; }
.lc-ws .pmenu button.on::after { content: "✓"; color: var(--primary-color, #03a9f4); }
.lc-ws.phone .mode-bar { top: 8px; }
`;

export const PHONE_TOP = `<button class="pm-btn" data-p="menu" title="Menu">⋯</button>`;
export const PHONE_TITLE = `<span class="p-title">Layer Card</span><button class="p-prev" data-a="preview" title="Preview">▶</button>`;
export const PHONE_HEAD = `<div class="p-head"><button data-p="back">‹ Canvas</button><span class="p-ht"></span></div>`;
export const PHONE_HTML = `
  <div class="pbar">
    <div class="p-tabs">
      <button data-p="layers"><span class="ic">☰</span>Layers</button>
      <button data-p="add"><span class="ic">＋</span>Add</button>
      <button data-p="card"><span class="ic">⚙</span>Card</button>
      <button data-p="scenes"><span class="ic">🎬</span>Scenes</button>
    </div>
    <div class="p-sel">
      <div class="p-chips">
        <button data-chip="move">Move</button><button data-chip="size">Size</button><button data-chip="style">Style</button>
        <button data-chip="entity">Entity</button><button data-chip="tap">Tap</button><button data-p="settings">⋯ All settings</button>
      </div>
      <div class="p-strip"></div>
      <div class="p-acts">
        <button data-p="duplicate"><span class="ic">⧉</span>Copy</button>
        <button data-p="forward"><span class="ic">⬆</span>Forward</button>
        <button data-p="backward"><span class="ic">⬇</span>Back</button>
        <button data-p="lock"><span class="ic">🔒</span>Lock</button>
        <button data-p="delete"><span class="ic">🗑</span>Delete</button>
        <button data-p="deselect"><span class="ic">✕</span>Done</button>
      </div>
    </div>
  </div>
  <div class="p-hint"></div>
  <div class="pm-back"></div><div class="pmenu"></div>`;

type Card = HTMLElement & {
  zoomTo(s: number, x?: number, y?: number): void;
  panBy(dx: number, dy: number): void;
  fitZoom: number;
  viewInfo: { scale: number; offsetX: number; offsetY: number; viewW: number; viewH: number; canvasW: number; canvasH: number };
  nudge(k: string, big?: boolean): void;
  cancelDrag(): void;
  remoteDrag(e: PointerEvent, f: number): boolean;
};

export interface PhoneHost {
  dialog: HTMLDialogElement;
  view: HTMLElement;
  card: () => Card | undefined;
  editor: () => HTMLElement | undefined;
  hass: () => Hass | undefined;
  /** Runs a menu action (the menu bar's). */
  act: (a: string) => void;
  /** Ticks for the ⋯ menu's on/off items. */
  flags: () => Record<string, boolean>;
}

const SWATCHES = ["#ffffff", "#000000", "#03a9f4", "#ff9800", "#4caf50", "#f44336", "#9c27b0", "#ffeb3b", "transparent"];
type Chip = "move" | "size" | "style" | "entity" | "tap";

/** Sets up the phone layout; returns a function that takes it down. */
export function setupPhone(h: PhoneHost): () => void {
  const { dialog, view } = h;
  const b = bus();
  const phoneMq = window.matchMedia("(max-width: 700px)");
  const touchMq = window.matchMedia("(pointer: coarse)");
  const pmenu = dialog.querySelector(".pmenu") as HTMLElement;
  const pmBack = dialog.querySelector(".pm-back") as HTMLElement;
  const strip = dialog.querySelector(".p-strip") as HTMLElement;
  const title = dialog.querySelector(".p-title") as HTMLElement;
  const hint = dialog.querySelector(".p-hint") as HTMLElement;
  const head = dialog.querySelector(".p-ht") as HTMLElement;
  let page: "" | "layers" | "add" | "settings" = "";
  let chip: Chip = "move";
  let big = false;
  const isPhone = () => dialog.classList.contains("phone");

  const cfg = (): LayerCardConfig | undefined => {
    try {
      return JSON.parse(b.configJson ?? "null") ?? undefined;
    } catch {
      return undefined;
    }
  };
  /** The selected layer as the canvas shows it: in the device layout and scene being edited. */
  const layer = (): LayerConfig | undefined => {
    const l = cfg()?.layers?.[b.selected];
    return l ? inScene(inLayout(l, b.layout || undefined), b.scene || undefined) : undefined;
  };
  const set = (patch: Partial<LayerConfig>, commit = true) => b.dispatchEvent(new CustomEvent("set-layer", { detail: { patch, commit } }));
  const menu = (a: string) => b.dispatchEvent(new CustomEvent("menu", { detail: a }));

  let hintTimer = 0;
  const showHint = (text: string, key?: string) => {
    if (key) {
      try {
        if (localStorage.getItem(`layer-card-hint-${key}`)) return;
        localStorage.setItem(`layer-card-hint-${key}`, "1");
      } catch {
        /* private mode */
      }
    }
    hint.textContent = text;
    hint.classList.add("on");
    clearTimeout(hintTimer);
    hintTimer = window.setTimeout(() => hint.classList.remove("on"), 3200);
  };

  // ---------- pages ----------
  const setPage = (p: typeof page) => {
    page = p;
    dialog.classList.toggle("page-open", !!p && isPhone());
    const ed = h.editor();
    if (ed) {
      if (isPhone()) ed.setAttribute("sheet", p || "layers");
      else ed.removeAttribute("sheet");
    }
    head.textContent = p === "layers" ? "Layers" : p === "add" ? "Add" : p === "settings" ? layer()?.name ?? "Settings" : "";
    if (p !== "add") menu("close-popups");
  };

  // ---------- the selected layer's quick controls ----------
  const fmt = (v: unknown) => (v === undefined || v === null || v === "" ? "–" : typeof v === "number" ? `${Math.round(v * 10) / 10}%` : String(v));
  const step = (v: unknown, by: number): unknown => {
    if (typeof v === "string" && /px$/.test(v)) return `${Math.max(1, Math.round(parseFloat(v) + by * 4))}px`;
    const n = typeof v === "number" ? v : parseFloat(String(v ?? 0)) || 0;
    const out = Math.max(0.5, Math.round((n + by) * 10) / 10);
    return typeof v === "string" ? `${out}%` : out;
  };
  const kind = (l: LayerConfig) => (l.text ? "text" : l.shape ? "shape" : l.control ? "control" : l.picture ? "picture" : l.card ? "card" : "other");
  const swatches = (cur: string | undefined, pick: (c: string) => void) => {
    const box = document.createElement("div");
    box.className = "sw";
    for (const c of SWATCHES) {
      const bt = document.createElement("button");
      bt.style.background = c === "transparent" ? "repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 10px 10px" : c;
      bt.title = c;
      if ((cur ?? "").toLowerCase() === c) bt.classList.add("on");
      bt.addEventListener("click", () => pick(c));
      box.appendChild(bt);
    }
    const lab = document.createElement("label");
    lab.title = "Any colour";
    const inp = document.createElement("input");
    inp.type = "color";
    inp.value = /^#[0-9a-f]{6}$/i.test(cur ?? "") ? cur! : "#03a9f4";
    inp.addEventListener("input", () => pick(inp.value));
    lab.appendChild(inp);
    box.appendChild(lab);
    return box;
  };
  const slider = (min: number, max: number, stepV: number, value: number, put: (v: number, commit: boolean) => void) => {
    const r = document.createElement("input");
    r.type = "range";
    r.min = String(min);
    r.max = String(max);
    r.step = String(stepV);
    r.value = String(value);
    r.addEventListener("input", () => put(Number(r.value), false));
    r.addEventListener("change", () => put(Number(r.value), true));
    return r;
  };
  const el = (html: string) => {
    const d = document.createElement("div");
    d.innerHTML = html;
    return d.firstElementChild as HTMLElement;
  };
  const lbl = (t: string) => el(`<div class="lbl">${t}</div>`);
  const btn = (t: string, fn: () => void, cls = "pb") => {
    const x = document.createElement("button");
    x.className = cls;
    x.textContent = t;
    x.addEventListener("click", fn);
    return x;
  };

  const drawStrip = () => {
    const l = layer();
    strip.textContent = "";
    dialog.querySelectorAll<HTMLElement>(".p-chips [data-chip]").forEach((c) => c.classList.toggle("on", c.dataset.chip === chip));
    if (!l) return;
    if (chip === "move") {
      const row = el(`<div class="row"><div class="num"><small>X</small><b class="vx">${fmt(l.x)}</b></div><div class="num"><small>Y</small><b class="vy">${fmt(l.y)}</b></div></div>`);
      strip.appendChild(row);
      const pad = el(`<div class="row"></div>`);
      for (const [k, t] of [["ArrowLeft", "◀"], ["ArrowUp", "▲"], ["ArrowDown", "▼"], ["ArrowRight", "▶"]]) pad.appendChild(btn(t, () => h.card()?.nudge(k, big)));
      const st = btn(big ? "10 px" : "1 px", () => {
        big = !big;
        st.textContent = big ? "10 px" : "1 px";
      });
      st.classList.add("wide");
      pad.appendChild(st);
      strip.appendChild(pad);
      strip.appendChild(el(`<div class="muted">Drag anywhere on the canvas to move it, finer than your finger.</div>`));
    } else if (chip === "size") {
      for (const k of ["width", "height"] as const) {
        const row = el(`<div class="row"></div>`);
        const w = el(`<div class="num"><small>${k === "width" ? "Width" : "Height"}</small><b class="v${k[0]}">${fmt(l[k])}</b></div>`);
        row.appendChild(btn("−", () => set({ [k]: step(layer()?.[k], -1) } as Partial<LayerConfig>)));
        row.appendChild(w);
        row.appendChild(btn("+", () => set({ [k]: step(layer()?.[k], 1) } as Partial<LayerConfig>)));
        strip.appendChild(row);
      }
      strip.appendChild(lbl(`Rotation <span class="vr">${Math.round(Number(l.rotation ?? 0))}°</span>`));
      strip.appendChild(slider(-180, 180, 1, Number(l.rotation ?? 0), (v, c) => set({ rotation: v || undefined }, c)));
    } else if (chip === "style") {
      const k = kind(l);
      if (k === "text") {
        strip.appendChild(lbl("Text colour"));
        strip.appendChild(swatches(l.text?.color, (c) => set({ text: { ...layer()!.text!, color: c } })));
        strip.appendChild(lbl("Size"));
        strip.appendChild(slider(8, 160, 1, Number(l.text?.size ?? 24), (v, c) => set({ text: { ...layer()!.text!, size: v } }, c)));
        const row = el(`<div class="row"></div>`);
        const bold = Number(l.text?.weight ?? 400) >= 600 || l.text?.weight === "bold";
        const bb = btn("B  Bold", () => set({ text: { ...layer()!.text!, weight: bold ? 400 : 700 } }));
        bb.classList.add("wide");
        if (bold) bb.classList.add("on");
        row.appendChild(bb);
        for (const [a, t] of [["left", "⟸"], ["center", "≡"], ["right", "⟹"]] as const) {
          const x = btn(t, () => set({ text: { ...layer()!.text!, align: a } }));
          if ((l.text?.align ?? "left") === a) x.classList.add("on");
          row.appendChild(x);
        }
        strip.appendChild(row);
      } else if (k === "shape") {
        strip.appendChild(lbl("Fill"));
        strip.appendChild(swatches(l.shape?.fill, (c) => set({ shape: { ...layer()!.shape!, fill: c, gradient: undefined } })));
      } else if (k === "control") {
        strip.appendChild(lbl("Colour"));
        strip.appendChild(swatches(l.control?.color, (c) => set({ control: { ...layer()!.control!, color: c } })));
      } else {
        strip.appendChild(lbl("Background"));
        strip.appendChild(swatches(typeof l.background === "string" ? l.background : undefined, (c) => set({ background: c === "transparent" ? undefined : c })));
      }
      if (k !== "text") {
        const rect = k === "shape" && (l.shape?.type ?? "rectangle") === "rectangle";
        const r = rect ? Number(l.shape?.radius ?? 0) : parseFloat(String(l.radius ?? 0)) || 0;
        strip.appendChild(lbl("Corners"));
        strip.appendChild(slider(0, 80, 1, r, (v, c) => set(rect ? { shape: { ...layer()!.shape!, radius: v || undefined } } : { radius: v || undefined }, c)));
      }
      strip.appendChild(lbl("Opacity"));
      strip.appendChild(slider(0, 1, 0.01, Number(l.opacity ?? 1), (v, c) => set({ opacity: v >= 1 ? undefined : v }, c)));
    } else if (chip === "entity") {
      const k = kind(l);
      const cur = k === "control" ? l.control?.entity : k === "card" ? (l.card?.entity as string | undefined) : l.entity;
      if (k === "text") {
        strip.appendChild(el(`<div class="muted">Text shows live values: double-tap the text, then ＋ Value.</div>`));
        strip.appendChild(btn("✎ Edit the text", () => b.dispatchEvent(new CustomEvent("edit-text-request", { detail: { index: b.selected, selectAll: false } })), "pb wide"));
      } else if (k === "control" || k === "card" || l.entity) {
        const put = (v: string) => {
          const x = layer()!;
          if (k === "control") set({ control: { ...x.control!, entity: v } });
          else if (k === "card") set({ card: { ...x.card!, entity: v } });
          else set({ entity: v || undefined });
        };
        const hass = h.hass();
        if (hass && customElements.get("ha-selector")) {
          const sel = document.createElement("ha-selector") as HTMLElement & { hass?: Hass; selector?: unknown; value?: unknown; label?: string };
          sel.className = "ent";
          sel.hass = hass;
          sel.selector = { entity: {} };
          sel.value = cur;
          sel.label = "Entity";
          sel.addEventListener("value-changed", (e) => {
            e.stopPropagation();
            put(String((e as CustomEvent<{ value: unknown }>).detail?.value ?? ""));
          });
          strip.appendChild(sel);
        } else {
          const s = document.createElement("select");
          const dom = cur?.split(".")[0];
          const ids = Object.keys(hass?.states ?? {}).filter((id) => !dom || id.startsWith(`${dom}.`)).sort();
          s.innerHTML = ids.map((id) => `<option value="${id}" ${id === cur ? "selected" : ""}>${String(hass?.states[id]?.attributes?.friendly_name ?? id).replace(/</g, "&lt;")}</option>`).join("");
          s.addEventListener("change", () => put(s.value));
          strip.appendChild(s);
        }
      } else {
        strip.appendChild(el(`<div class="muted">This layer doesn't follow an entity. You can show it only when an entity is on, in All settings › When.</div>`));
        strip.appendChild(btn("⋯ All settings", () => setPage("settings"), "pb wide"));
      }
    } else if (chip === "tap") {
      const a = l.tap_action?.action ?? "none";
      const ent = l.control?.entity ?? (l.card?.entity as string | undefined) ?? l.entity;
      strip.appendChild(lbl("When tapped"));
      const row = el(`<div class="row"></div>`);
      const opts: [string, string][] = [["none", "Nothing"], ["toggle", "Toggle"], ["more-info", "More info"]];
      for (const [v, t] of opts) {
        const x = btn(t, () => set({ tap_action: v === "none" ? undefined : { action: v as "toggle", ...(ent ? { entity: ent } : {}) } }), "pb wide");
        if (a === v) x.classList.add("on");
        row.appendChild(x);
      }
      strip.appendChild(row);
      const other = !["none", "toggle", "more-info"].includes(a);
      strip.appendChild(btn(other ? `${a}… (change in All settings)` : "Other: open a page, a popup, a scene…", () => setPage("settings"), "pb wide"));
    }
  };
  /** Keeps the numbers in the strip up to date while a layer is dragged. */
  const paintNums = () => {
    const l = layer();
    if (!l) return;
    const put = (c: string, v: string) => {
      const x = strip.querySelector(c);
      if (x) x.textContent = v;
    };
    put(".vx", fmt(l.x));
    put(".vy", fmt(l.y));
    put(".vw", fmt(l.width));
    put(".vh", fmt(l.height));
    put(".vr", `${Math.round(Number(l.rotation ?? 0))}°`);
  };

  const paint = () => {
    const sel = b.selected >= 0;
    dialog.classList.toggle("has-sel", sel && isPhone());
    const l = layer();
    title.textContent = sel ? l?.name ?? "Layer" : "Layer Card";
    const lock = dialog.querySelector('.p-acts [data-p="lock"]') as HTMLElement | null;
    lock?.classList.toggle("on", !!l?.locked);
    if (lock) lock.lastChild!.textContent = l?.locked ? "Locked" : "Lock";
  };

  // ---------- zoom to the layer tapped ----------
  let fingers = 0;
  const zoomTo = (i: number) => {
    const c = h.card();
    const r = b.rects[i];
    if (!c || !r?.width || !r.height) return;
    let v = c.viewInfo;
    const sw = r.width * v.scale;
    const sh = r.height * v.scale;
    if (sw < 120 || sh < 40) {
      const s = Math.min(4, Math.max(v.scale, Math.min((v.viewW * 0.55) / r.width, (v.viewH * 0.4) / r.height)));
      c.zoomTo(s);
      v = c.viewInfo;
    }
    const cx = v.offsetX + (r.left + r.width / 2) * v.scale;
    const cy = v.offsetY + (r.top + r.height / 2) * v.scale;
    const inside = cx > 40 && cx < v.viewW - 40 && cy > 40 && cy < v.viewH - 40;
    if (!inside || sw < 120 || sh < 40) c.panBy(v.viewW / 2 - cx, v.viewH * 0.45 - cy);
  };
  let lastSel = -1;
  const onSelect = () => {
    paint();
    if (!isPhone()) return;
    if (b.selected >= 0 && b.selected !== lastSel) {
      chip = "move";
      drawStrip();
      if (page === "layers" || page === "add") setPage("");
      const i = b.selected;
      // After the finger lifts, so a drag that selects isn't thrown off.
      window.setTimeout(() => {
        if (fingers === 0 && b.selected === i) zoomTo(i);
      }, 260);
      showHint("Tip: drag anywhere on the canvas to move it", "remote-drag");
    } else if (b.selected >= 0) drawStrip();
    if (b.selected < 0 && page === "settings") setPage("");
    lastSel = b.selected;
  };
  const onConfig = () => {
    paint();
    if (isPhone() && b.selected >= 0) paintNums();
  };

  // ---------- buttons ----------
  const closePm = () => {
    pmenu.classList.remove("on");
    pmBack.classList.remove("on");
  };
  pmenu.innerHTML = [...dialog.querySelectorAll<HTMLElement>(".menubar > .m")]
    .map((m) => `<h4>${(m.querySelector(":scope > button") as HTMLElement).textContent ?? ""}</h4>${[...m.querySelectorAll<HTMLElement>(".menu button")].map((x) => x.outerHTML).join("")}`)
    .join("");
  pmBack.addEventListener("pointerdown", closePm);
  pmenu.querySelectorAll<HTMLElement>("button[data-a]").forEach((x) =>
    x.addEventListener("click", () => {
      closePm();
      h.act(x.dataset.a!);
    }),
  );
  const pAct = (p: string) => {
    if (p === "menu") {
      const flags = h.flags();
      pmenu.querySelectorAll<HTMLElement>("button.tg").forEach((x) => x.classList.toggle("on", !!flags[x.dataset.a!]));
      pmenu.classList.add("on");
      pmBack.classList.add("on");
    } else if (p === "back") setPage("");
    else if (p === "layers") setPage("layers");
    else if (p === "settings") setPage("settings");
    else if (p === "add") {
      setPage("add");
      menu("add");
    } else if (p === "card") h.act("view-page");
    else if (p === "scenes") h.act("scenes");
    else if (p === "lock") set({ locked: layer()?.locked ? undefined : true });
    else menu(p);
  };
  dialog.querySelectorAll<HTMLElement>("[data-p]").forEach((x) =>
    x.addEventListener("click", (e) => {
      e.stopPropagation();
      pAct(x.dataset.p!);
    }),
  );
  dialog.querySelectorAll<HTMLElement>(".p-chips [data-chip]").forEach((x) =>
    x.addEventListener("click", () => {
      chip = x.dataset.chip as Chip;
      drawStrip();
    }),
  );

  // ---------- fingers on the canvas ----------
  // Two fingers pinch and pan. One finger on the empty canvas moves the selected layer (finer than the finger),
  // or pans when nothing is selected; a tap there deselects.
  const touches = new Map<number, { x: number; y: number }>();
  let pinch: { d: number; x: number; y: number } | undefined;
  let one: { id: number; x: number; y: number; moved: boolean; remote: boolean; box: number } | undefined;
  const mid = () => {
    const [a, c] = [...touches.values()];
    return { d: Math.hypot(a.x - c.x, a.y - c.y), x: (a.x + c.x) / 2, y: (a.y + c.y) / 2 };
  };
  const has = (e: Event, cls: string[]) => (e.composedPath() as HTMLElement[]).some((x) => cls.some((c) => x?.classList?.contains?.(c)));
  /** The layer box under a finger, if any (the topmost, as the overlay stacks them). */
  const boxAt = (e: Event): number => {
    const x = (e.composedPath() as HTMLElement[]).find((el) => el?.classList?.contains?.("box"));
    return x?.dataset?.i !== undefined ? Number(x.dataset.i) : -1;
  };
  // What the overlay keeps: the selected layer itself, its handles, and the editor's own bars. Everything else on
  // the canvas, background layers included, is "anywhere".
  const onBox = (e: Event) =>
    has(e, ["handle", "rotate", "mode-bar", "pv", "gear", "lc-text-edit"]) || (b.selected >= 0 ? has(e, ["selected"]) : has(e, ["box"]));
  const down = (e: PointerEvent) => {
    if (e.pointerType !== "touch") return;
    fingers++;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touches.size === 2) {
      e.stopPropagation();
      e.preventDefault();
      h.card()?.cancelDrag();
      one = undefined;
      pinch = mid();
    } else if (touches.size === 1 && isPhone() && !onBox(e)) {
      e.stopPropagation();
      e.preventDefault();
      const remote = b.selected >= 0 && !!h.card()?.remoteDrag(e, 0.5);
      one = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, remote, box: boxAt(e) };
    }
  };
  const move = (e: PointerEvent) => {
    if (!touches.has(e.pointerId)) return;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && touches.size >= 2) {
      e.stopPropagation();
      const m = mid();
      const r = view.getBoundingClientRect();
      if (pinch.d > 0 && m.d > 0) h.card()?.zoomTo((h.card()!.viewInfo.scale * m.d) / pinch.d, m.x - r.left, m.y - r.top);
      h.card()?.panBy(m.x - pinch.x, m.y - pinch.y);
      pinch = m;
    } else if (one && e.pointerId === one.id) {
      const dx = e.clientX - one.x;
      const dy = e.clientY - one.y;
      if (!one.moved && Math.hypot(dx, dy) < 8) {
        if (!one.remote) e.stopPropagation();
        return;
      }
      one.moved = true;
      if (one.remote) return; // the layer's drag takes it
      e.stopPropagation();
      h.card()?.panBy(dx, dy);
      one.x = e.clientX;
      one.y = e.clientY;
    }
  };
  const up = (e: PointerEvent) => {
    if (e.pointerType === "touch") fingers = Math.max(0, fingers - 1);
    if (!touches.has(e.pointerId)) return;
    touches.delete(e.pointerId);
    if (pinch) {
      e.stopPropagation();
      if (touches.size < 2) pinch = undefined;
    } else if (one && e.pointerId === one.id) {
      const tap = !one.moved && e.type === "pointerup";
      const { remote, box } = one;
      one = undefined;
      if (!remote) e.stopPropagation();
      if (tap) {
        if (remote) h.card()?.cancelDrag();
        // A tap picks the layer under the finger; on the empty pasteboard it deselects.
        if (box >= 0) {
          b.selected = box;
          b.dispatchEvent(new CustomEvent("select", { detail: box }));
        } else menu("deselect");
      }
    }
  };
  // iPhone Safari zooms the whole page on a pinch even when the page asks it not to; keep pinches for the canvas.
  const noPageZoom = (e: Event) => e.preventDefault();
  const noTouchZoom = (e: TouchEvent) => {
    if (e.touches.length > 1) e.preventDefault();
  };
  dialog.addEventListener("gesturestart", noPageZoom);
  dialog.addEventListener("gesturechange", noPageZoom);
  dialog.addEventListener("touchmove", noTouchZoom, { passive: false });
  view.addEventListener("pointerdown", down, true);
  view.addEventListener("pointermove", move, true);
  view.addEventListener("pointerup", up, true);
  view.addEventListener("pointercancel", up, true);

  const apply = () => {
    dialog.classList.toggle("touch", touchMq.matches || phoneMq.matches);
    const was = isPhone();
    dialog.classList.toggle("phone", phoneMq.matches);
    if (was !== phoneMq.matches) {
      setPage("");
      requestAnimationFrame(() => {
        const c = h.card();
        c?.zoomTo(0);
        // As wide as the screen, less a small margin (fit leaves room for the pasteboard).
        const v = c?.viewInfo;
        if (c && v && phoneMq.matches && v.canvasW) {
          const s = Math.min((v.viewW - 16) / v.canvasW, (v.viewH - 24) / v.canvasH);
          if (s > v.scale) c.zoomTo(s);
        }
      });
    }
    paint();
    if (isPhone()) {
      drawStrip();
      showHint("Tap a layer · pinch to zoom · two fingers to pan", "phone-intro");
    }
  };
  b.addEventListener("select", onSelect);
  b.addEventListener("config-json", onConfig);
  b.addEventListener("state", onConfig);
  phoneMq.addEventListener("change", apply);
  touchMq.addEventListener("change", apply);
  apply();

  return () => {
    phoneMq.removeEventListener("change", apply);
    touchMq.removeEventListener("change", apply);
    b.removeEventListener("select", onSelect);
    b.removeEventListener("config-json", onConfig);
    b.removeEventListener("state", onConfig);
    clearTimeout(hintTimer);
    dialog.removeEventListener("gesturestart", noPageZoom);
    dialog.removeEventListener("gesturechange", noPageZoom);
    dialog.removeEventListener("touchmove", noTouchZoom);
  };
}
