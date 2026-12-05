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
    _guides: { state: true },
  };

  layers: OverlayLayer[] = [];
  rects: Rect[] = [];
  W = 0;
  H = 0;
  scale = 1;
  selected = -1;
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

  private _start(e: PointerEvent, index: number, mode: Mode) {
    e.stopPropagation();
    e.preventDefault();
    this._select(index);
    (this.renderRoot.querySelector(".overlay") as HTMLElement)?.focus();
    const layer = this.layers[index];
    if (!layer || layer.locked) return;
    (this.renderRoot.querySelector(".overlay") as HTMLElement).setPointerCapture(e.pointerId);
    this._drag = { index, mode, startX: e.clientX, startY: e.clientY, rect: { ...this.rects[index] }, layer: { ...layer }, pointerId: e.pointerId };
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
      if (!e.altKey) {
        const xs = [0, W / 2, W];
        const ys = [0, H / 2, H];
        this.rects.forEach((o, i) => {
          if (i === d.index || !o.width) return;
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
    } else if (d.mode === "rotate") {
      const o = (this.renderRoot.querySelector(".overlay") as HTMLElement).getBoundingClientRect();
      const cx = o.left + (r.left + r.width / 2) * s;
      const cy = o.top + (r.top + r.height / 2) * s;
      patch.rotation = angleFrom(cx, cy, e.clientX, e.clientY, e.shiftKey ? 15 : undefined);
    } else {
      let { left, top, width, height } = r;
      if (d.mode.includes("e")) width = Math.max(min, r.width + dx);
      if (d.mode.includes("s")) height = Math.max(min, r.height + dy);
      if (d.mode.includes("w")) {
        width = Math.max(min, r.width - dx);
        left = r.left + r.width - width;
      }
      if (d.mode.includes("n")) {
        height = Math.max(min, r.height - dy);
        top = r.top + r.height - height;
      }
      if (e.shiftKey && d.mode.length === 2 && r.height > 0) {
        const ratio = r.width / r.height;
        if (width / height > ratio) width = height * ratio;
        else height = width / ratio;
        if (d.mode.includes("w")) left = r.left + r.width - width;
        if (d.mode.includes("n")) top = r.top + r.height - height;
      }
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
    this._emit("lc-patch", { index: d.index, patch: {}, commit: true });
  };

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
    const map: Record<string, Partial<LayerSettings>> = {
      ArrowLeft: { x: nudge(l.x, -step) },
      ArrowRight: { x: nudge(l.x, step) },
      ArrowUp: { y: nudge(l.y, -step) },
      ArrowDown: { y: nudge(l.y, step) },
    };
    if (!map[e.key]) return;
    e.preventDefault();
    e.stopPropagation();
    this._emit("lc-patch", { index: i, patch: map[e.key], commit: true });
  };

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
      @pointerdown=${() => this._select(-1)}
    >
      ${this.layers.map((l, i) => {
        const r = this.rects[i];
        if (!r || !r.width) return nothing;
        const sel = i === this.selected;
        return html`<div
          class="box ${sel ? "selected" : ""} ${l.locked ? "locked" : ""}"
          style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:${i + 1};transform:rotate(${Number(l.rotation ?? 0)}deg)"
          title=${l.name ?? l.card.type}
          @pointerdown=${(e: PointerEvent) => this._start(e, i, "move")}
        >
          ${sel && !l.locked
            ? html`${HANDLES.map((h) => html`<span class="handle ${h}" @pointerdown=${(e: PointerEvent) => this._start(e, i, h)}></span>`)}${l._bound?.includes("rotation")
                ? nothing
                : html`<span class="rotate" @pointerdown=${(e: PointerEvent) => this._start(e, i, "rotate")}></span>`}`
            : nothing}
          ${sel ? html`<span class="tag">${l.name ?? l.card.type}</span>` : nothing}
        </div>`;
      })}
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
    .box {
      position: absolute;
      box-sizing: border-box;
      border: calc(1px * var(--inv, 1)) dashed rgba(127, 127, 127, 0.7);
      cursor: move;
      transform-origin: center center;
    }
    .box:hover {
      border-color: var(--lc-accent);
    }
    .box.locked {
      cursor: default;
      border-style: dotted;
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
