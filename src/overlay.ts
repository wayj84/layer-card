import { LitElement, css, html, nothing } from "lit";
import { angleFrom, fromPx, snapRect, unitOf, type Rect } from "./geometry";
import type { LayerConfig, LayerSettings, ResolvedSettings } from "./types";
import type { GradientConfig } from "./shape";
import { layerEffects, overlayGradient } from "./effects";
import type { GradKey } from "./bus";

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
  /** Moved past the touch slop (a few pixels). */
  moved?: boolean;
  /** Finger moves this much per pixel: a drag away from the layer moves it finer (phone). */
  factor?: number;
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
    mode: {},
    gradEdit: { attribute: false },
    cardGradient: { attribute: false },
    _removing: { state: true },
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
  /** move: normal handles; transform: Free Transform corners and slant; crop: crop edges. */
  mode: "move" | "transform" | "crop" = "move";
  gradEdit?: { index: number; key: GradKey };
  /** The card's background gradient, for its handles. */
  cardGradient?: GradientConfig;
  private _removing = -1;
  /** A drag on one of the special handles (Free Transform, crop, gradient). */
  private _op?: { id: number; move: (e: PointerEvent) => void; end: () => void };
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

  /** Layers whose boxes are under a point, top first (locked layers let clicks through, so they aren't listed). */
  private _under(x: number, y: number): number[] {
    const root = this.renderRoot as ShadowRoot;
    const els = (root.elementsFromPoint?.(x, y) ?? []) as HTMLElement[];
    const out: number[] = [];
    for (const el of els) {
      const i = el.classList?.contains("box") ? Number(el.dataset.i) : NaN;
      if (Number.isInteger(i) && !out.includes(i)) out.push(i);
    }
    // The selected box is drawn on top so it can always be dragged; list in true stacking order.
    return out.sort((a, b) => b - a);
  }

  private _start(e: PointerEvent, index: number, mode: Mode) {
    e.stopPropagation();
    e.preventDefault();
    if (mode === "move" && e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
      // Alt+click picks the next layer down under the pointer, round and round.
      const here = this._under(e.clientX, e.clientY);
      if (here.length > 1) {
        const k = here.indexOf(this.selected);
        index = here[k < 0 ? 0 : (k + 1) % here.length];
      }
    }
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
    // Touch: holding still on a layer opens its menu, like a right-click.
    clearTimeout(this._press);
    if (e.pointerType === "touch" && mode === "move") {
      const x = e.clientX, y = e.clientY, pid = e.pointerId;
      this._press = window.setTimeout(() => {
        const d = this._drag;
        if (!d || d.index !== index || d.moved) return;
        this.cancelDrag();
        // The finger lifting would click whatever menu item opens under it.
        const eat = (ev: Event) => {
          ev.stopPropagation();
          ev.preventDefault();
        };
        // Only that lift: stop eating shortly after the finger comes up, so the next real tap on the menu works.
        window.addEventListener("click", eat, { capture: true, once: true });
        const lift = (u: PointerEvent) => {
          if (u.pointerId !== pid) return;
          window.removeEventListener("pointerup", lift, true);
          window.removeEventListener("pointercancel", lift, true);
          setTimeout(() => window.removeEventListener("click", eat, { capture: true }), 250);
        };
        window.addEventListener("pointerup", lift, true);
        window.addEventListener("pointercancel", lift, true);
        this._emit("lc-context", { index, x, y, under: this._under(x, y) });
      }, 550);
    }
  }

  private _press = 0;

  /** Stops a drag and puts the layers back where they were (a second finger for pinch, or a long press). */
  cancelDrag(): void {
    clearTimeout(this._press);
    const d = this._drag;
    if (!d) return;
    this._drag = undefined;
    this._guides = { x: [], y: [] };
    this._readout = undefined;
    const back = (l: Partial<LayerSettings>) => ({ x: l.x, y: l.y, width: l.width, height: l.height, rotation: l.rotation });
    if (d.moved) {
      this._emit("lc-patch", { index: d.index, patch: back(d.layer), commit: false });
      d.others.forEach((o) => this._emit("lc-patch", { index: o.index, patch: back(o.layer), commit: false }));
    }
  }

  private _move = (e: PointerEvent) => {
    if (this._op && e.pointerId === this._op.id) {
      this._op.move(e);
      return;
    }
    const d = this._drag;
    if (!d || e.pointerId !== d.pointerId) return;
    const s = this.scale || 1;
    if (!d.moved) {
      // A finger wobbles: only start moving after a few pixels, so a tap or long press doesn't nudge the layer.
      if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < (e.pointerType === "touch" ? 8 : 1)) return;
      d.moved = true;
      clearTimeout(this._press);
    }
    const dx = ((e.clientX - d.startX) * (d.factor ?? 1)) / s;
    const dy = ((e.clientY - d.startY) * (d.factor ?? 1)) / s;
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
    if (this._op && e.pointerId === this._op.id) {
      const op = this._op;
      this._op = undefined;
      this._readout = undefined;
      op.end();
      return;
    }
    const d = this._drag;
    if (!d || e.pointerId !== d.pointerId) return;
    clearTimeout(this._press);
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

  /** Phone: a finger anywhere on the canvas drags the selected layers, at `factor` of its speed. */
  remoteDrag(e: PointerEvent, factor = 0.5): boolean {
    const index = this.selected;
    const layer = this.layers[index];
    const rect = this.rects[index];
    if (!layer || layer.locked || !rect?.width) return false;
    (this.renderRoot.querySelector(".overlay") as HTMLElement)?.setPointerCapture(e.pointerId);
    const others = this.multi
      .filter((i) => i !== index && this.layers[i] && !this.layers[i].locked && this.rects[i]?.width)
      .map((i) => ({ index: i, rect: { ...this.rects[i] }, layer: { ...this.layers[i] } }));
    this._drag = { index, mode: "move", startX: e.clientX, startY: e.clientY, rect: { ...rect }, layer: { ...layer }, pointerId: e.pointerId, others, factor };
    return true;
  }

  /** Whether a drag is running. */
  get dragging(): boolean {
    return !!this._drag?.moved;
  }

  /** Moves the selection one step, like an arrow key (the phone's nudge pad). */
  nudge(key: string, big = false): void {
    this._key({ key, shiftKey: big, preventDefault() {}, stopPropagation() {} } as unknown as KeyboardEvent);
  }

  /** A pointer position in a layer's own axes, measured from the layer's centre. */
  private _local(e: { clientX: number; clientY: number }, i: number): [number, number] {
    const s = this.scale || 1;
    const o = (this.renderRoot.querySelector(".overlay") as HTMLElement).getBoundingClientRect();
    const r = i === -1 ? { left: 0, top: 0, width: this.W, height: this.H } : this.rects[i];
    const px = (e.clientX - o.left) / s - (r.left + r.width / 2);
    const py = (e.clientY - o.top) / s - (r.top + r.height / 2);
    const rad = (Number(this.layers[i]?.rotation ?? 0) * Math.PI) / 180;
    const c = Math.cos(rad);
    const sn = Math.sin(rad);
    return [px * c + py * sn, -px * sn + py * c];
  }

  private _beginOp(e: PointerEvent, i: number, move: (l: [number, number], e: PointerEvent) => Partial<LayerSettings> | undefined, end?: () => Partial<LayerSettings> | undefined) {
    e.stopPropagation();
    e.preventDefault();
    const ov = this.renderRoot.querySelector(".overlay") as HTMLElement;
    ov.setPointerCapture(e.pointerId);
    let last: Partial<LayerSettings> | undefined;
    this._op = {
      id: e.pointerId,
      move: (ev) => {
        const p = move(this._local(ev, i), ev);
        if (p) {
          last = p;
          this._emit("lc-patch", { index: i, patch: p, commit: false });
        }
      },
      end: () => {
        const p = end?.() ?? {};
        this._emit("lc-patch", { index: i, patch: p, commit: true });
        void last;
      },
    };
  }

  private _skewTan(l: OverlayLayer): [number, number] {
    const t = (d: unknown) => Math.tan(((Number(d) || 0) * Math.PI) / 180);
    return [t(l.skew_x), t(l.skew_y)];
  }

  /** Free Transform: four corners (perspective) and four edge handles (slant). */
  private _renderTransform(i: number, l: OverlayLayer, r: Rect) {
    const w = r.width;
    const h = r.height;
    const o = (l.warp ?? []).map((n) => Number(n) || 0);
    const [tx, ty] = this._skewTan(l);
    const S = (x: number, y: number): [number, number] => [x + tx * y + w / 2, ty * x + y + h / 2];
    const base: [number, number][] = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
    const corners = base.map(([x, y], k) => S(x + ((o[2 * k] ?? 0) / 100) * w, y + ((o[2 * k + 1] ?? 0) / 100) * h));
    const mids: [string, number, number][] = [["n", 0, -h / 2], ["e", w / 2, 0], ["s", 0, h / 2], ["w", -w / 2, 0]];
    const corner = (e: PointerEvent, k: number) => {
      const start = this._local(e, i);
      const w0 = [...Array(8)].map((_, j) => o[j] ?? 0);
      const det = 1 - tx * ty || 1;
      this._beginOp(e, i, ([lx, ly]) => {
        const dx = lx - start[0];
        const dy = ly - start[1];
        const px = (dx - tx * dy) / det;
        const py = (dy - ty * dx) / det;
        const warp = [...w0];
        warp[2 * k] = Math.round((w0[2 * k] + (px / w) * 100) * 10) / 10;
        warp[2 * k + 1] = Math.round((w0[2 * k + 1] + (py / h) * 100) * 10) / 10;
        this._readout = { left: r.left, top: r.top + r.height, text: "Perspective: drag corners · Enter to finish" };
        return { warp };
      });
    };
    const slant = (e: PointerEvent, side: string) => {
      const start = this._local(e, i);
      this._beginOp(e, i, ([lx, ly], ev) => {
        const dx = lx - start[0];
        const dy = ly - start[1];
        const deg = (t: number) => {
          let d = (Math.atan(t) * 180) / Math.PI;
          if (ev.shiftKey) d = Math.round(d / 15) * 15;
          return Math.max(-70, Math.min(70, Math.round(d * 10) / 10));
        };
        let p: Partial<LayerSettings>;
        if (side === "n") p = { skew_x: deg(tx - dx / (h / 2)) };
        else if (side === "s") p = { skew_x: deg(tx + dx / (h / 2)) };
        else if (side === "e") p = { skew_y: deg(ty + dy / (w / 2)) };
        else p = { skew_y: deg(ty - dy / (w / 2)) };
        this._readout = { left: r.left, top: r.top + r.height, text: `Slant ${p.skew_x ?? l.skew_x ?? 0}° × ${p.skew_y ?? l.skew_y ?? 0}°` };
        return p;
      });
    };
    return html`<svg class="tx-outline" width=${w} height=${h}><polygon points=${corners.map((c) => c.join(",")).join(" ")}></polygon></svg>
      ${corners.map(([x, y], k) => html`<span class="txh corner" style="left:${x}px;top:${y}px" title="Drag for perspective" @pointerdown=${(e: PointerEvent) => corner(e, k)}></span>`)}
      ${mids.map(([side, x, y]) => {
        const [mx, my] = S(x, y);
        return html`<span class="txh slant ${side}" style="left:${mx}px;top:${my}px" title="Drag to slant" @pointerdown=${(e: PointerEvent) => slant(e, side)}></span>`;
      })}`;
  }

  /** Crop: drag the four edges in. */
  private _renderCrop(i: number, l: OverlayLayer, r: Rect) {
    const c = { top: 0, right: 0, bottom: 0, left: 0, ...(l.crop ?? {}) };
    const w = r.width;
    const h = r.height;
    const edge = (e: PointerEvent, side: "top" | "right" | "bottom" | "left") => {
      const start = this._local(e, i);
      const c0 = { ...c };
      this._beginOp(e, i, ([lx, ly]) => {
        const dx = ((lx - start[0]) / w) * 100;
        const dy = ((ly - start[1]) / h) * 100;
        const n = { ...c0 };
        const cl = (v: number, max: number) => Math.round(Math.max(0, Math.min(max, v)) * 10) / 10;
        if (side === "top") n.top = cl(c0.top + dy, 99 - c0.bottom);
        if (side === "bottom") n.bottom = cl(c0.bottom - dy, 99 - c0.top);
        if (side === "left") n.left = cl(c0.left + dx, 99 - c0.right);
        if (side === "right") n.right = cl(c0.right - dx, 99 - c0.left);
        this._readout = { left: r.left, top: r.top + r.height, text: `Crop ${n.top}% ${n.right}% ${n.bottom}% ${n.left}%` };
        return { crop: n };
      });
    };
    const L = (c.left / 100) * w;
    const T = (c.top / 100) * h;
    const R = w - (c.right / 100) * w;
    const B = h - (c.bottom / 100) * h;
    return html`<div class="dim" style="left:0;top:0;width:${w}px;height:${T}px"></div>
      <div class="dim" style="left:0;top:${B}px;width:${w}px;height:${h - B}px"></div>
      <div class="dim" style="left:0;top:${T}px;width:${L}px;height:${B - T}px"></div>
      <div class="dim" style="left:${R}px;top:${T}px;width:${w - R}px;height:${B - T}px"></div>
      <div class="crop-frame" style="left:${L}px;top:${T}px;width:${R - L}px;height:${B - T}px"></div>
      <span class="croph h" style="left:${(L + R) / 2}px;top:${T}px" @pointerdown=${(e: PointerEvent) => edge(e, "top")}></span>
      <span class="croph h" style="left:${(L + R) / 2}px;top:${B}px" @pointerdown=${(e: PointerEvent) => edge(e, "bottom")}></span>
      <span class="croph v" style="left:${L}px;top:${(T + B) / 2}px" @pointerdown=${(e: PointerEvent) => edge(e, "left")}></span>
      <span class="croph v" style="left:${R}px;top:${(T + B) / 2}px" @pointerdown=${(e: PointerEvent) => edge(e, "right")}></span>`;
  }

  /** The gradient the handles edit, and how to send a changed one back. */
  private _gradTarget(l: OverlayLayer | undefined): { g?: GradientConfig; send: (g: GradientConfig) => Partial<LayerSettings> } {
    const key = this.gradEdit!.key;
    if (key === "card") return { g: this.cardGradient, send: (g) => ({ background_gradient: g }) };
    if (!l) return { send: () => ({}) };
    if (key === "shape") return { g: l.shape?.gradient, send: (g) => ({ shape: { ...l.shape!, gradient: g } }) as Partial<LayerSettings> };
    if (key.startsWith("fx:")) {
      const j = Number(key.slice(3));
      const fx = layerEffects(l as Parameters<typeof layerEffects>[0]);
      const e = fx[j];
      if (!e || e.type !== "gradient_overlay") return { send: () => ({}) };
      return {
        g: overlayGradient(e),
        send: (g) => ({ effects: fx.map((x, k) => (k === j ? { ...x, gradient: g } : x)) }) as Partial<LayerSettings>,
      };
    }
    return { g: l.background_gradient, send: (g) => ({ background_gradient: g }) };
  }

  /**
   * On-canvas gradient handles. Linear and radial: the gradient's line with its ends and a marker for each colour
   * stop. Angle (conic): a ring around the centre with the stops on it and a handle that turns it.
   */
  private _renderGradient(i: number, l: OverlayLayer | undefined, r: Rect) {
    const { g, send } = this._gradTarget(l);
    if (!g || (g.colors ?? []).length < 1) return nothing;
    const w = r.width;
    const h = r.height;
    const n = g.colors.length;
    const stops = g.colors.map((_, k) => (typeof g.stops?.[k] === "number" ? g.stops![k] : n > 1 ? (k / (n - 1)) * 100 : 0));
    const sorted = (colors: string[], st: number[]) => {
      const order = colors.map((_, j) => j).sort((a, b) => st[a] - st[b]);
      return { colors: order.map((j) => colors[j]), stops: order.map((j) => st[j]) };
    };
    // Where a point is along the gradient (0 to 100) and how far it is from the line or ring.
    let posOf: (p: [number, number]) => { pos: number; dist: number };
    let at: (p: number) => [number, number];
    const conic = g.type === "conic";
    const radial = g.type === "radial";
    let sx = 0, sy = 0, ex = 0, ey = 0;
    const R = Math.max(12, Math.min(w, h) * 0.35);
    const a0 = Number(g.angle ?? (conic ? 0 : 180));
    if (conic) {
      at = (p) => {
        const t = ((a0 + p * 3.6 - 90) * Math.PI) / 180;
        return [w / 2 + R * Math.cos(t), h / 2 + R * Math.sin(t)];
      };
      posOf = ([lx, ly]) => {
        const deg = ((Math.atan2(lx, -ly) * 180) / Math.PI - a0 + 720) % 360;
        return { pos: Math.round((deg / 3.6) * 10) / 10, dist: Math.abs(Math.hypot(lx, ly) - R) };
      };
    } else {
      if (radial) {
        ex = Math.sqrt(w * w + h * h) / 2;
      } else {
        const th = (a0 * Math.PI) / 180;
        const L = Math.abs(w * Math.sin(th)) + Math.abs(h * Math.cos(th));
        ex = (Math.sin(th) * L) / 2;
        ey = (-Math.cos(th) * L) / 2;
        sx = -ex;
        sy = -ey;
      }
      at = (p) => [sx + ((ex - sx) * p) / 100 + w / 2, sy + ((ey - sy) * p) / 100 + h / 2];
      posOf = ([lx, ly]) => {
        const vx = ex - sx;
        const vy = ey - sy;
        const t = ((lx - sx) * vx + (ly - sy) * vy) / (vx * vx + vy * vy || 1);
        const dist = Math.abs((lx - sx) * vy - (ly - sy) * vx) / Math.sqrt(vx * vx + vy * vy || 1);
        return { pos: Math.round(Math.max(0, Math.min(100, t * 100)) * 10) / 10, dist };
      };
    }
    const turn = (e: PointerEvent, which: "start" | "end") => {
      this._beginOp(e, i, ([lx, ly], ev) => {
        const vx = which === "end" ? lx : -lx;
        const vy = which === "end" ? ly : -ly;
        let a = ((Math.atan2(vx, -vy) * 180) / Math.PI + 360) % 360;
        a = ev.shiftKey ? Math.round(a / 15) * 15 : Math.round(a);
        this._readout = { left: r.left, top: r.top + r.height, text: `Angle ${a}°` };
        return send({ ...g, angle: a });
      });
    };
    const drag = (e: PointerEvent, k: number, colors: string[], st: number[]) => {
      let cur = { colors, stops: st };
      const far = 40 / (this.scale || 1);
      this._beginOp(
        e,
        i,
        (lp) => {
          const { pos, dist } = posOf(lp);
          const stops2 = [...cur.stops];
          stops2[k] = pos;
          cur = { colors: cur.colors, stops: stops2 };
          this._removing = dist > far && cur.colors.length > 2 ? k : -1;
          this._readout = { left: r.left, top: r.top + r.height, text: this._removing >= 0 ? "Let go to remove this colour" : `${pos}%` };
          return send({ ...g, colors: cur.colors, stops: stops2 });
        },
        () => {
          let colors2 = cur.colors;
          let stops2 = cur.stops;
          if (this._removing === k) {
            colors2 = colors2.filter((_, j) => j !== k);
            stops2 = stops2.filter((_, j) => j !== k);
          }
          this._removing = -1;
          return send({ ...g, ...sorted(colors2, stops2) });
        },
      );
    };
    const addAt = (e: PointerEvent) => {
      const { pos } = posOf(this._local(e, i));
      let near = 0;
      stops.forEach((p, k) => {
        if (Math.abs(p - pos) < Math.abs(stops[near] - pos)) near = k;
      });
      const colors = [...g.colors, g.colors[near]];
      const st = [...stops, pos];
      drag(e, colors.length - 1, colors, st);
      this._emit("lc-patch", { index: i, patch: send({ ...g, colors, stops: st }), commit: false });
    };
    const stopsHtml = g.colors.map((c, k) => {
      const [px, py] = at(stops[k]);
      return html`<span class="gstop ${this._removing === k ? "removing" : ""}" title="Drag along the ${conic ? "ring" : "line"}; drag away to remove"
        style="left:${px}px;top:${py}px;background:${c}" @pointerdown=${(e: PointerEvent) => drag(e, k, [...g.colors], [...stops])}></span>`;
    });
    const off = 18 / (this.scale || 1);
    if (conic) {
      const t = ((a0 - 90) * Math.PI) / 180;
      const hx = w / 2 + (R + off) * Math.cos(t);
      const hy = h / 2 + (R + off) * Math.sin(t);
      return html`<svg class="grad-line" width=${w} height=${h}>
          <circle cx=${w / 2} cy=${h / 2} r=${R} class="shadow"></circle>
          <circle cx=${w / 2} cy=${h / 2} r=${R}></circle>
          <line x1=${w / 2} y1=${h / 2} x2=${hx} y2=${hy}></line>
          <circle cx=${w / 2} cy=${h / 2} r=${R} class="hit" @pointerdown=${addAt}><title>Click to add a colour</title></circle>
        </svg>
        <span class="gend" title="Drag to turn the gradient" style="left:${hx}px;top:${hy}px" @pointerdown=${(e: PointerEvent) => turn(e, "end")}></span>
        ${stopsHtml}`;
    }
    const [x1, y1] = at(0);
    const [x2, y2] = at(100);
    // The turn handles sit just past the line's ends, so they never hide the end colour stops.
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const ux = (x2 - x1) / len;
    const uy = (y2 - y1) / len;
    return html`<svg class="grad-line" width=${w} height=${h}>
        <line x1=${x1} y1=${y1} x2=${x2} y2=${y2} class="shadow"></line>
        <line x1=${x1} y1=${y1} x2=${x2} y2=${y2}></line>
        <line x1=${x1} y1=${y1} x2=${x2} y2=${y2} class="hit" @pointerdown=${addAt}><title>Click to add a colour</title></line>
      </svg>
      ${radial ? nothing : html`<span class="gend" title="Drag to turn the gradient" style="left:${x1 - ux * off}px;top:${y1 - uy * off}px" @pointerdown=${(e: PointerEvent) => turn(e, "start")}></span>
        <span class="gend" title="Drag to turn the gradient" style="left:${x2 + ux * off}px;top:${y2 + uy * off}px" @pointerdown=${(e: PointerEvent) => turn(e, "end")}></span>`}
      ${stopsHtml}`;
  }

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
      @pointerdown=${(e: PointerEvent) => {
        if (e.button === 2) return;
        this._setMulti([]);
        this._select(-1);
      }}
      @contextmenu=${(e: MouseEvent) => {
        e.preventDefault();
        this._emit("lc-context", { index: -1, x: e.clientX, y: e.clientY, under: this._under(e.clientX, e.clientY) });
      }}
    >
      ${this.layers.map((l, i) => {
        const r = this.rects[i];
        if (!r || !r.width) return nothing;
        const sel = i === this.selected;
        // A folder only gets a box for Free Transform; otherwise its contents are moved themselves.
        if (l.folder && !(sel && this.mode === "transform")) return nothing;
        // While a folder is being transformed, its contents' own boxes would only get in the way.
        if (!sel && this.mode === "transform" && this.layers[this.selected]?.folder) return nothing;
        return html`<div
          class="box ${sel ? "selected" : ""} ${this.multi.includes(i) ? "multi" : ""} ${l.locked ? "locked" : ""}"
          data-i=${i}
          style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:${l.folder ? 10000 : sel ? 9000 : i + 1};transform:rotate(${Number(l.rotation ?? 0)}deg)"
          title=${l.name ?? l.card?.type ?? l.shape?.type ?? (l.text ? "Text" : l.adjust ? "Adjustment" : "Layer")}
          @pointerdown=${(e: PointerEvent) => e.button !== 2 && this._start(e, i, "move")}
          @contextmenu=${(e: MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
            if (!this.multi.includes(i)) {
              this._setMulti([]);
              this._select(i);
            }
            this._emit("lc-context", { index: i, x: e.clientX, y: e.clientY, under: this._under(e.clientX, e.clientY) });
          }}
        >
          ${l.share
            ? html`<button class="gear" title="Shared space options" @pointerdown=${(e: Event) => e.stopPropagation()}
                @click=${(e: Event) => { e.stopPropagation(); this._emit("lc-share", i); }}>⚙</button>`
            : nothing}
          ${sel && !l.locked && this.mode === "transform" ? this._renderTransform(i, l, r) : nothing}
          ${sel && !l.locked && this.mode === "crop" ? this._renderCrop(i, l, r) : nothing}
          ${sel && !l.locked && this.mode === "move" && this.gradEdit?.index === i ? this._renderGradient(i, l, r) : nothing}
          ${sel && !l.locked && this.mode === "move"
            ? html`${HANDLES.map((h) => html`<span class="handle ${h}" @pointerdown=${(e: PointerEvent) => this._start(e, i, h)}></span>`)}${l._bound?.includes("rotation")
                ? nothing
                : html`<span class="rotate" @pointerdown=${(e: PointerEvent) => this._start(e, i, "rotate")}></span>`}`
            : nothing}
          ${sel ? html`<span class="tag">${l.name ?? l.card?.type ?? l.shape?.type}</span>` : nothing}
        </div>`;
      })}
      ${this.gradEdit?.index === -1 && this.mode === "move" && this.W && this.H
        ? html`<div class="card-grad" style="width:${this.W}px;height:${this.H}px">${this._renderGradient(-1, undefined, { left: 0, top: 0, width: this.W, height: this.H })}</div>`
        : nothing}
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
    /* Locked layers let clicks through to the layers under them (select them in the list). */
    .box.locked:not(.selected) {
      pointer-events: none;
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
    /* Touch screens: bigger handles to grab (the workspace sets --lc-touch). */
    .handle,
    .rotate {
      scale: calc(var(--inv, 1) * var(--lc-touch, 1));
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
    .gear {
      position: absolute;
      right: 4px;
      top: 4px;
      z-index: 3;
      scale: var(--inv, 1);
      transform-origin: 100% 0;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: none;
      background: var(--lc-accent);
      color: #fff;
      font-size: 15px;
      line-height: 26px;
      padding: 0;
      cursor: pointer;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
    }
    .tx-outline,
    .grad-line {
      position: absolute;
      left: 0;
      top: 0;
      overflow: visible;
      pointer-events: none;
    }
    .tx-outline polygon {
      fill: none;
      stroke: var(--lc-accent);
      stroke-width: calc(1.5px * var(--inv, 1));
      stroke-dasharray: calc(5px * var(--inv, 1));
    }
    .txh,
    .croph,
    .gend,
    .gstop {
      position: absolute;
      box-sizing: border-box;
      translate: -50% -50%;
      scale: var(--inv, 1);
      z-index: 2;
    }
    .txh {
      width: 12px;
      height: 12px;
      background: #fff;
      border: 2px solid var(--lc-accent);
    }
    .txh.corner {
      cursor: crosshair;
    }
    .txh.slant {
      border-radius: 50%;
      background: var(--lc-accent);
    }
    .txh.slant.n,
    .txh.slant.s {
      cursor: ew-resize;
    }
    .txh.slant.e,
    .txh.slant.w {
      cursor: ns-resize;
    }
    .dim {
      position: absolute;
      background: rgba(0, 0, 0, 0.45);
      pointer-events: none;
    }
    .crop-frame {
      position: absolute;
      box-sizing: border-box;
      border: calc(1.5px * var(--inv, 1)) dashed #fff;
      outline: calc(1px * var(--inv, 1)) solid rgba(0, 0, 0, 0.5);
      pointer-events: none;
    }
    .croph {
      background: #fff;
      border: 1px solid #000;
    }
    .croph.h {
      width: 28px;
      height: 6px;
      cursor: ns-resize;
    }
    .croph.v {
      width: 6px;
      height: 28px;
      cursor: ew-resize;
    }
    .card-grad {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 9999;
      pointer-events: none;
    }
    .card-grad > * {
      pointer-events: auto;
    }
    .card-grad > svg {
      pointer-events: none;
    }
    .grad-line circle {
      fill: none;
      stroke: #fff;
      stroke-width: calc(2px * var(--inv, 1));
    }
    .grad-line circle.shadow {
      stroke: rgba(0, 0, 0, 0.6);
      stroke-width: calc(4px * var(--inv, 1));
    }
    .grad-line circle.hit {
      stroke: transparent;
      stroke-width: calc(14px * var(--inv, 1));
      pointer-events: stroke;
      cursor: copy;
    }
    .grad-line line {
      stroke: #fff;
      stroke-width: calc(2px * var(--inv, 1));
    }
    .grad-line line.shadow {
      stroke: rgba(0, 0, 0, 0.6);
      stroke-width: calc(4px * var(--inv, 1));
    }
    .grad-line line.hit {
      stroke: transparent;
      stroke-width: calc(14px * var(--inv, 1));
      pointer-events: stroke;
      cursor: copy;
    }
    .gend {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 2px solid #fff;
      background: rgba(0, 0, 0, 0.5);
      cursor: grab;
    }
    .gstop {
      width: 16px;
      height: 16px;
      border-radius: 3px;
      border: 2px solid #fff;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6);
      cursor: ew-resize;
    }
    .gstop.removing {
      opacity: 0.35;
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
