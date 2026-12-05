import { LitElement, css, html, nothing } from "lit";
import { angleFrom, fromPx, snapRect, unitOf, type Rect } from "./geometry";
import type { LayerConfig, LayerSettings, ResolvedSettings } from "./types";

/** A layer as the overlay sees it: bound settings already replaced by their values, and which keys are bound. */
export type OverlayLayer = Omit<LayerConfig, keyof ResolvedSettings> & ResolvedSettings & { _bound?: string[] };

type Mode = "move" | "rotate" | "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
const HANDLES: Mode[] = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];

interface DragState {
  index: number;
  mode: Mode;
  startX: number;
  startY: number;
  rect: Rect;
  layer: OverlayLayer;
  pointerId: number;
  /** The rest of a multi-selection, moved by the same amount. */
  others: { index: number; rect: Rect; layer: OverlayLayer }[];
}

/**
 * Drag handles drawn over the card's canvas while it is being edited. Works in the canvas's own
 * (unscaled) pixels; `scale` converts pointer movement on screen back into canvas pixels.
 * Fires `lc-select` (detail: index) and `lc-patch` (detail: { index, patch, commit }).
 */
export class LayerCardOverlay extends LitElement {
  static properties = {
    layers: { attribute: false },
    rects: { attribute: false },
    W: { type: Number },
    H: { type: Number },
    scale: { type: Number },
    selected: { type: Number },
    multi: { attribute: false },
    grid: { type: Number },
    rulers: { type: Boolean },
    _readout: { state: true },
    _guides: { state: true },
  };

  layers: OverlayLayer[] = [];
  rects: Rect[] = [];
  W = 0;
  H = 0;
  scale = 1;
  selected = -1;
  /** Every selected layer when more than one is selected. */
  multi: number[] = [];
  /** Grid spacing in canvas px; 0 hides the grid and turns grid snapping off. */
  grid = 0;
  rulers = false;
  private _readout?: { left: number; top: number; text: string };
  private _guides: { x: number[]; y: number[] } = { x: [], y: [] };
  private _drag?: DragState;

  private _emit(type: string, detail: unknown) {
    // Settings that follow an entity are left alone when dragging.
    if (type === "lc-patch") {
      const d = detail as { index: number; patch: Record<string, unknown> };
      const bound = this.layers[d.index]?._bound;
      if (bound?.length) {
        const patch = { ...d.patch };
        for (const k of bound) delete patch[k];
        detail = { ...d, patch };
      }
    }
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  private _select(i: number) {
    if (i !== this.selected) {
      this.selected = i;
      this._emit("lc-select", i);
    }
  }

  private _setMulti(m: number[]) {
    const next = m.length > 1 ? [...new Set(m)].sort((a, b) => a - b) : [];
    if (JSON.stringify(next) === JSON.stringify(this.multi)) return;
    this.multi = next;
    this._emit("lc-multi", next);
  }

  private _start(e: PointerEvent, index: number, mode: Mode) {
    e.stopPropagation();
    e.preventDefault();
    if (mode === "move" && (e.shiftKey || e.ctrlKey || e.metaKey)) {
      // Shift or Ctrl click adds or removes a layer from the selection.
      const cur = this.multi.length ? this.multi : this.selected >= 0 ? [this.selected] : [];
      const next = cur.includes(index) ? cur.filter((i) => i !== index) : [...cur, index];
      this._setMulti(next);
      this._select(next.includes(index) ? index : (next[next.length - 1] ?? -1));
      return;
    }
    if (mode === "move" && !this.multi.includes(index)) {
      const g = this.layers[index]?.group;
      // Clicking a grouped layer picks the whole group; Alt picks just that layer.
      this._setMulti(g && !e.altKey ? this.layers.flatMap((l, i) => (l.group === g ? [i] : [])) : []);
    }
    this._select(index);
    (this.renderRoot.querySelector(".overlay") as HTMLElement)?.focus();
    const layer = this.layers[index];
    if (!layer || layer.locked) return;
    (this.renderRoot.querySelector(".overlay") as HTMLElement).setPointerCapture(e.pointerId);
    const others = mode === "move"
      ? this.multi
          .filter((i) => i !== index && this.layers[i] && !this.layers[i].locked && this.rects[i]?.width)
          .map((i) => ({ index: i, rect: { ...this.rects[i] }, layer: { ...this.layers[i] } }))
      : [];
    this._drag = { index, mode, startX: e.clientX, startY: e.clientY, rect: { ...this.rects[index] }, layer: { ...layer }, pointerId: e.pointerId, others };
  }

  private _move = (e: PointerEvent) => {
    const d = this._drag;
    if (!d || e.pointerId !== d.pointerId) return;
    const s = this.scale || 1;
    const dx = (e.clientX - d.startX) / s;
    const dy = (e.clientY - d.startY) / s;
    const r = d.rect;
    const l = d.layer;
    const { W, H } = this;
    const patch: Partial<LayerSettings> = {};
    const min = 12;
    if (d.mode === "move") {
      let left = r.left + dx;
      let top = r.top + dy;
      const noSnap = e.ctrlKey || e.metaKey;
      if (this.grid > 0 && !noSnap) {
        const g = this.grid;
        left = Math.round(left / g) * g;
        top = Math.round(top / g) * g;
        this._guides = { x: [], y: [] };
      } else if (!noSnap) {
        const xs = [0, W / 2, W];
        const ys = [0, H / 2, H];
        const moving = new Set([d.index, ...d.others.map((o) => o.index)]);
        this.rects.forEach((o, i) => {
          if (moving.has(i) || !o.width) return;
          xs.push(o.left, o.left + o.width / 2, o.left + o.width);
          ys.push(o.top, o.top + o.height / 2, o.top + o.height);
        });
        const sn = snapRect({ left, top, width: r.width, height: r.height }, xs, ys, 6 / s);
        left = sn.left;
        top = sn.top;
        this._guides = { x: sn.guidesX, y: sn.guidesY };
      } else this._guides = { x: [], y: [] };
      patch.x = fromPx(left, W, l.x);
      patch.y = fromPx(top, H, l.y);
      this._readout = { left: left, top: top + r.height, text: `x ${Math.round(left)}  y ${Math.round(top)} px` };
      const mx = left - r.left;
      const my = top - r.top;
      const more = d.others.map((o) => ({
        index: o.index,
        patch: this._strip(o.index, { x: fromPx(o.rect.left + mx, W, o.layer.x), y: fromPx(o.rect.top + my, H, o.layer.y) }),
      }));
      this._emit("lc-patch", { index: d.index, patch, commit: false, more });
      return;
    } else if (d.mode === "rotate") {
      const o = (this.renderRoot.querySelector(".overlay") as HTMLElement).getBoundingClientRect();
      const cx = o.left + (r.left + r.width / 2) * s;
      const cy = o.top + (r.top + r.height / 2) * s;
      patch.rotation = angleFrom(cx, cy, e.clientX, e.clientY, e.shiftKey ? 15 : undefined);
      this._readout = { left: r.left, top: r.top + r.height, text: `${Math.round(Number(patch.rotation))}°` };
    } else {
      let { left, top, width, height } = r;
      // On a rotated layer, work in the layer's own axes so the handle follows the pointer.
      const rad = (Number(l.rotation ?? 0) * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const ldx = rad ? dx * cos + dy * sin : dx;
      const ldy = rad ? -dx * sin + dy * cos : dy;
      if (d.mode.includes("e")) width = Math.max(min, r.width + ldx);
      if (d.mode.includes("s")) height = Math.max(min, r.height + ldy);
      if (d.mode.includes("w")) {
        width = Math.max(min, r.width - ldx);
        left = r.left + r.width - width;
      }
      if (d.mode.includes("n")) {
        height = Math.max(min, r.height - ldy);
        top = r.top + r.height - height;
      }
      if (e.altKey) {
        // Alt: resize around the centre, both sides at once.
        if (d.mode.includes("e")) width = Math.max(min, r.width + 2 * ldx);
        if (d.mode.includes("w")) width = Math.max(min, r.width - 2 * ldx);
        if (d.mode.includes("s")) height = Math.max(min, r.height + 2 * ldy);
        if (d.mode.includes("n")) height = Math.max(min, r.height - 2 * ldy);
      }
      if (this.grid > 0 && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && !rad) {
        const g = this.grid;
        const snap = (n: number) => Math.round(n / g) * g;
        if (d.mode.includes("e")) width = Math.max(min, snap(left + width) - left);
        if (d.mode.includes("s")) height = Math.max(min, snap(top + height) - top);
        if (d.mode.includes("w")) {
          const right = r.left + r.width;
          left = snap(left);
          width = Math.max(min, right - left);
        }
        if (d.mode.includes("n")) {
          const bottom = r.top + r.height;
          top = snap(top);
          height = Math.max(min, bottom - top);
        }
      }
      if (e.shiftKey && d.mode.length === 2 && r.height > 0) {
        const ratio = r.width / r.height;
        if (width / height > ratio) width = height * ratio;
        else height = width / ratio;
        if (d.mode.includes("w")) left = r.left + r.width - width;
        if (d.mode.includes("n")) top = r.top + r.height - height;
      }
      if (e.altKey) {
        left = r.left + (r.width - width) / 2;
        top = r.top + (r.height - height) / 2;
      }
      if (rad) {
        // Keep the opposite corner or edge where it is on screen: move the centre by the change,
        // turned back into canvas axes.
        const cdx = left + width / 2 - (r.left + r.width / 2);
        const cdy = top + height / 2 - (r.top + r.height / 2);
        const cx = r.left + r.width / 2 + cdx * cos - cdy * sin;
        const cy = r.top + r.height / 2 + cdx * sin + cdy * cos;
        left = cx - width / 2;
        top = cy - height / 2;
      }
      this._readout = { left, top: top + height, text: `${Math.round(width)} × ${Math.round(height)} px` };
      if (left !== r.left) patch.x = fromPx(left, W, l.x);
      if (top !== r.top) patch.y = fromPx(top, H, l.y);
      if (width !== r.width) patch.width = fromPx(width, W, l.width ?? "100%");
      if (height !== r.height) {
        const hu = unitOf(l.height, "auto");
        patch.height = fromPx(height, H, l.height, hu === "auto" ? "px" : hu);
      }
    }
    this._emit("lc-patch", { index: d.index, patch, commit: false });
  };

  private _up = (e: PointerEvent) => {
    const d = this._drag;
    if (!d || e.pointerId !== d.pointerId) return;
    this._drag = undefined;
    this._guides = { x: [], y: [] };
    this._readout = undefined;
    this._emit("lc-patch", { index: d.index, patch: {}, commit: true, more: d.others.map((o) => ({ index: o.index, patch: {} })) });
  };

  /** Drops settings that follow an entity from a patch. */
  private _strip(index: number, patch: Partial<LayerSettings>): Partial<LayerSettings> {
    const bound = this.layers[index]?._bound;
    if (!bound?.length) return patch;
    const out: Record<string, unknown> = { ...patch };
    for (const k of bound) delete out[k];
    return out as Partial<LayerSettings>;
  }

  /** Arrow keys nudge the selected layer by 1 (Shift: 10) in its own unit. */
  private _key = (e: KeyboardEvent) => {
    const i = this.selected;
    const l = this.layers[i];
    if (!l || l.locked) return;
    const step = e.shiftKey ? 10 : 1;
    const nudge = (v: ResolvedSettings["x"], by: number) => {
      if (unitOf(v) === "px") return `${Math.round(parseFloat(String(v)) + by)}px`;
      const n = typeof v === "number" ? v : parseFloat(String(v ?? 0)) || 0;
      const out = Number((n + by).toFixed(1));
      return typeof v === "string" ? `${out}%` : out;
    };
    const dir: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = dir[e.key];
    if (!d) return;
    e.preventDefault();
    e.stopPropagation();
    const patchFor = (ly: OverlayLayer): Partial<LayerSettings> =>
      d[0] ? { x: nudge(ly.x, d[0] * step) } : { y: nudge(ly.y, d[1] * step) };
    const more = this.multi
      .filter((j) => j !== i && this.layers[j] && !this.layers[j].locked)
      .map((j) => ({ index: j, patch: this._strip(j, patchFor(this.layers[j])) }));
    this._emit("lc-patch", { index: i, patch: patchFor(l), commit: true, more });
  };

  /** Rulers along the top and left edges, in canvas px. */
  private _renderRulers() {
    const s = this.scale || 1;
    // Pick a tick spacing that stays readable at this zoom.
    const step = [10, 25, 50, 100, 200, 250, 500].find((n) => n * s >= 45) ?? 1000;
    const xs: number[] = [];
    for (let x = 0; x <= this.W; x += step) xs.push(x);
    const ys: number[] = [];
    for (let y = 0; y <= this.H; y += step) ys.push(y);
    const sel = this.rects[this.selected];
    return html`<div class="ruler top">
        ${xs.map((x) => html`<span class="tick" style="left:${x}px"><i>${x}</i></span>`)}
        ${sel ? html`<span class="mark" style="left:${sel.left}px;width:${sel.width}px"></span>` : nothing}
      </div>
      <div class="ruler left">
        ${ys.map((y) => html`<span class="tick" style="top:${y}px"><i>${y}</i></span>`)}
        ${sel ? html`<span class="mark" style="top:${sel.top}px;height:${sel.height}px"></span>` : nothing}
      </div>`;
  }

  protected render() {
    const inv = 1 / (this.scale || 1);
    return html`<div
      class="overlay"
      tabindex="0"
      style="width:${this.W}px;height:${this.H}px;--inv:${inv}"
      @pointermove=${this._move}
      @pointerup=${this._up}
      @pointercancel=${this._up}
      @keydown=${this._key}
      @pointerdown=${() => {
        this._setMulti([]);
        this._select(-1);
      }}
    >
      ${this.layers.map((l, i) => {
        const r = this.rects[i];
        if (!r || !r.width) return nothing;
        const sel = i === this.selected;
        return html`<div
          class="box ${sel ? "selected" : ""} ${this.multi.includes(i) ? "multi" : ""} ${l.locked ? "locked" : ""}"
          style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:${i + 1};transform:rotate(${Number(l.rotation ?? 0)}deg)"
          title=${l.name ?? l.card?.type ?? l.shape?.type}
          @pointerdown=${(e: PointerEvent) => this._start(e, i, "move")}
        >
          ${sel && !l.locked
            ? html`${HANDLES.map((h) => html`<span class="handle ${h}" @pointerdown=${(e: PointerEvent) => this._start(e, i, h)}></span>`)}${l._bound?.includes("rotation")
                ? nothing
                : html`<span class="rotate" @pointerdown=${(e: PointerEvent) => this._start(e, i, "rotate")}></span>`}`
            : nothing}
          ${sel ? html`<span class="tag">${l.name ?? l.card?.type ?? l.shape?.type}</span>` : nothing}
        </div>`;
      })}
      ${this.grid > 0
        ? html`<div class="grid" style="background-size:${this.grid}px ${this.grid}px"></div>`
        : nothing}
      ${this.rulers ? this._renderRulers() : nothing}
      ${this._readout
        ? html`<div class="readout" style="left:${this._readout.left}px;top:${this._readout.top}px">${this._readout.text}</div>`
        : nothing}
      ${this._guides.x.map((x) => html`<div class="guide v" style="left:${x}px"></div>`)}
      ${this._guides.y.map((y) => html`<div class="guide h" style="top:${y}px"></div>`)}
    </div>`;
  }

  static styles = css`
    :host {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 10001;
      --lc-accent: var(--primary-color, #03a9f4);
    }
    .overlay {
      position: relative;
      outline: none;
      touch-action: none;
      user-select: none;
    }
    .grid {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background-image: linear-gradient(to right, rgba(127, 127, 127, 0.25) calc(1px * var(--inv, 1)), transparent 0),
        linear-gradient(to bottom, rgba(127, 127, 127, 0.25) calc(1px * var(--inv, 1)), transparent 0);
    }
    .ruler {
      position: absolute;
      pointer-events: none;
      background: rgba(30, 30, 30, 0.75);
      color: #fff;
      overflow: hidden;
    }
    .ruler.top {
      left: 0;
      right: 0;
      top: calc(-16px * var(--inv, 1));
      height: calc(16px * var(--inv, 1));
    }
    .ruler.left {
      top: 0;
      bottom: 0;
      left: calc(-16px * var(--inv, 1));
      width: calc(16px * var(--inv, 1));
    }
    .ruler .tick {
      position: absolute;
      border-left: calc(1px * var(--inv, 1)) solid rgba(255, 255, 255, 0.6);
      height: 100%;
    }
    .ruler.left .tick {
      border-left: none;
      border-top: calc(1px * var(--inv, 1)) solid rgba(255, 255, 255, 0.6);
      width: 100%;
      height: auto;
    }
    .ruler i {
      position: absolute;
      font: normal calc(9px * var(--inv, 1)) sans-serif;
      left: calc(2px * var(--inv, 1));
      top: 0;
    }
    .ruler.left i {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      left: 0;
      top: calc(2px * var(--inv, 1));
    }
    .ruler .mark {
      position: absolute;
      background: var(--lc-accent);
      opacity: 0.6;
    }
    .ruler.top .mark {
      top: 0;
      height: 100%;
    }
    .ruler.left .mark {
      left: 0;
      width: 100%;
    }
    .readout {
      position: absolute;
      z-index: 100000;
      margin-top: calc(6px * var(--inv, 1));
      padding: calc(2px * var(--inv, 1)) calc(6px * var(--inv, 1));
      border-radius: calc(4px * var(--inv, 1));
      background: rgba(0, 0, 0, 0.8);
      color: #fff;
      font: calc(11px * var(--inv, 1)) sans-serif;
      white-space: nowrap;
      pointer-events: none;
    }
    .box {
      position: absolute;
      box-sizing: border-box;
      /* Clean view: only the selected layer shows its box; others show a hint on hover. */
      border: calc(1px * var(--inv, 1)) solid transparent;
      cursor: move;
      transform-origin: center center;
    }
    .box:hover {
      border-color: color-mix(in srgb, var(--lc-accent) 60%, transparent);
    }
    .box.locked {
      cursor: default;
      border-style: dotted;
    }
    .box.multi {
      border: calc(2px * var(--inv, 1)) dashed var(--lc-accent);
    }
    .box.selected {
      border: calc(2px * var(--inv, 1)) solid var(--lc-accent);
    }
    .handle,
    .rotate,
    .tag {
      scale: var(--inv, 1);
    }
    .handle {
      position: absolute;
      width: 10px;
      height: 10px;
      background: var(--card-background-color, #fff);
      border: 2px solid var(--lc-accent);
      box-sizing: border-box;
      border-radius: 2px;
    }
    .handle.nw { left: -6px; top: -6px; cursor: nwse-resize; transform-origin: 100% 100%; }
    .handle.n { left: calc(50% - 5px); top: -6px; cursor: ns-resize; transform-origin: 50% 100%; }
    .handle.ne { right: -6px; top: -6px; cursor: nesw-resize; transform-origin: 0 100%; }
    .handle.e { right: -6px; top: calc(50% - 5px); cursor: ew-resize; transform-origin: 0 50%; }
    .handle.se { right: -6px; bottom: -6px; cursor: nwse-resize; transform-origin: 0 0; }
    .handle.s { left: calc(50% - 5px); bottom: -6px; cursor: ns-resize; transform-origin: 50% 0; }
    .handle.sw { left: -6px; bottom: -6px; cursor: nesw-resize; transform-origin: 100% 0; }
    .handle.w { left: -6px; top: calc(50% - 5px); cursor: ew-resize; transform-origin: 100% 50%; }
    .rotate {
      position: absolute;
      left: calc(50% - 6px);
      top: -30px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid var(--lc-accent);
      background: var(--card-background-color, #fff);
      box-sizing: border-box;
      cursor: grab;
      transform-origin: 50% 100%;
    }
    .rotate::after {
      content: "";
      position: absolute;
      left: 3px;
      top: 10px;
      width: 2px;
      height: 16px;
      background: var(--lc-accent);
    }
    .tag {
      position: absolute;
      left: -2px;
      bottom: 100%;
      margin-bottom: 2px;
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 4px;
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      white-space: nowrap;
      pointer-events: none;
      transform-origin: 0 100%;
      font-family: var(--ha-font-family-body, sans-serif);
    }
    .guide {
      position: absolute;
      background: #ff4081;
      pointer-events: none;
    }
    .guide.v { top: 0; bottom: 0; width: calc(1px * var(--inv, 1)); }
    .guide.h { left: 0; right: 0; height: calc(1px * var(--inv, 1)); }
  `;
}

if (!customElements.get("layer-card-overlay")) customElements.define("layer-card-overlay", LayerCardOverlay);
