/**
 * Map style viewing on the dashboard: pinch, drag and zoom the card inside a fixed viewport, like a map.
 * Taps on controls still work: a press only becomes a drag once it moves a few px.
 */
import type { MapConfig } from "./types";

export interface MapView {
  /** Scale of the canvas on screen. */
  s: number;
  /** Where the canvas's top-left sits in the viewport, in screen px. */
  x: number;
  y: number;
}

export interface MapBox {
  /** Viewport size in screen px. */
  vw: number;
  vh: number;
  /** Whole canvas size in canvas px. */
  cw: number;
  ch: number;
  /** One screen of the canvas in canvas px. */
  pw: number;
  ph: number;
}

export function mapLimits(box: MapBox, cfg: MapConfig | undefined): { min: number; max: number; fit: number; one: number } {
  const one = box.vw / box.pw;
  const fit = Math.min(box.vw / box.cw, box.vh / box.ch);
  const min = Math.min(fit, (one * (cfg?.min_zoom ?? 100)) / 100);
  const max = Math.max(fit, (one * (cfg?.max_zoom ?? 400)) / 100);
  return { min, max, fit, one };
}

/** Keeps the canvas covering the viewport (or centred where it is smaller than it). */
export function clampView(v: MapView, box: MapBox, cfg: MapConfig | undefined): MapView {
  const { min, max } = mapLimits(box, cfg);
  const s = Math.min(max, Math.max(min, v.s));
  const w = box.cw * s;
  const h = box.ch * s;
  const x = w <= box.vw ? (box.vw - w) / 2 : Math.min(0, Math.max(box.vw - w, v.x));
  const y = h <= box.vh ? (box.vh - h) / 2 : Math.min(0, Math.max(box.vh - h, v.y));
  return { s, x, y };
}

export function startView(box: MapBox, cfg: MapConfig | undefined): MapView {
  const { fit, one } = mapLimits(box, cfg);
  const s = cfg?.start === "center" ? one : fit;
  return clampView({ s, x: (box.vw - box.cw * s) / 2, y: (box.vh - box.ch * s) / 2 }, box, cfg);
}

/** Zooms by `k` keeping the viewport point (px, py) still. */
export function zoomAt(v: MapView, k: number, px: number, py: number, box: MapBox, cfg: MapConfig | undefined): MapView {
  const s = v.s * k;
  return clampView({ s, x: px - ((px - v.x) / v.s) * s, y: py - ((py - v.y) / v.s) * s }, box, cfg);
}

interface Gesture {
  pts: Map<number, { x: number; y: number }>;
  start?: { v: MapView; x: number; y: number; d: number; cx: number; cy: number };
  moved: boolean;
  lastTap: number;
  lastX: number;
  lastY: number;
}

export interface MapHost {
  el: HTMLElement;
  /** The viewport element (gets the gesture); its top-left is the origin. */
  viewport(): HTMLElement | null;
  box(): MapBox | undefined;
  cfg(): MapConfig | undefined;
  get(): MapView;
  set(v: MapView, animate?: boolean): void;
  /** A drag started: drop any pending tap so it doesn't fire. */
  cancelTap(): void;
  /** Called when the user stops touching (for spring back). */
  idle(): void;
}

/** Wires pointer, wheel and double-tap gestures; returns a function that removes them. */
export function attachMap(h: MapHost): () => void {
  const g: Gesture = { pts: new Map(), moved: false, lastTap: -Infinity, lastX: 0, lastY: 0 };
  let suppressClick = -Infinity;
  const local = (e: { clientX: number; clientY: number }) => {
    const r = h.viewport()?.getBoundingClientRect();
    return { x: e.clientX - (r?.left ?? 0), y: e.clientY - (r?.top ?? 0) };
  };
  const inside = (e: Event) => {
    const vp = h.viewport();
    return !!vp && e.composedPath().includes(vp) && !e.composedPath().some((n) => n instanceof HTMLElement && n.classList?.contains("map-ui"));
  };
  const begin = () => {
    const p = [...g.pts.values()];
    const v = h.get();
    if (p.length >= 2) {
      const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
      g.start = { v, x: 0, y: 0, d, cx: (p[0].x + p[1].x) / 2, cy: (p[0].y + p[1].y) / 2 };
    } else if (p.length === 1) g.start = { v, x: p[0].x, y: p[0].y, d: 0, cx: 0, cy: 0 };
    else g.start = undefined;
  };
  const down = (e: PointerEvent) => {
    if (!h.box() || !inside(e) || (e.pointerType === "mouse" && e.button !== 0)) return;
    g.pts.set(e.pointerId, local(e));
    if (g.pts.size === 1) g.moved = false;
    begin();
    if (g.pts.size >= 2) {
      // Two fingers: this is a pinch, never a tap.
      g.moved = true;
      h.cancelTap();
    }
  };
  const move = (e: PointerEvent) => {
    if (!g.pts.has(e.pointerId) || !g.start) return;
    g.pts.set(e.pointerId, local(e));
    const box = h.box();
    if (!box) return;
    const p = [...g.pts.values()];
    const st = g.start;
    if (p.length >= 2 && st.d) {
      const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
      const cx = (p[0].x + p[1].x) / 2;
      const cy = (p[0].y + p[1].y) / 2;
      const s = st.v.s * (d / st.d);
      // The canvas point under the first centre stays under the fingers.
      const ux = (st.cx - st.v.x) / st.v.s;
      const uy = (st.cy - st.v.y) / st.v.s;
      h.set(clampView({ s, x: cx - ux * s, y: cy - uy * s }, box, h.cfg()));
      e.preventDefault();
      return;
    }
    const dx = p[0].x - st.x;
    const dy = p[0].y - st.y;
    if (!g.moved && Math.hypot(dx, dy) < 8) return;
    if (!g.moved) {
      g.moved = true;
      h.cancelTap();
      try {
        h.el.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    h.set(clampView({ s: st.v.s, x: st.v.x + dx, y: st.v.y + dy }, box, h.cfg()));
    e.preventDefault();
  };
  const up = (e: PointerEvent) => {
    if (!g.pts.has(e.pointerId)) return;
    const pos = local(e);
    g.pts.delete(e.pointerId);
    if (g.moved) {
      // The drag ends here: the layer under the finger must not see a tap.
      e.stopPropagation();
      suppressClick = performance.now();
    } else if (g.pts.size === 0) {
      // A double tap on an empty spot (not on a control) zooms in or goes back to the start.
      const onAction = e.composedPath().some((n) => n instanceof HTMLElement && (n.classList?.contains("tap") || n.tagName === "LAYER-CARD-CONTROL"));
      const now = performance.now();
      if (!onAction && now - g.lastTap < 300 && Math.hypot(pos.x - g.lastX, pos.y - g.lastY) < 30) {
        g.lastTap = 0;
        const box = h.box();
        const mode = h.cfg()?.double_tap ?? "zoom";
        if (box && mode !== "none") {
          const v = h.get();
          const { max } = mapLimits(box, h.cfg());
          if (mode === "reset" || v.s >= max * 0.98) h.set(startView(box, h.cfg()), true);
          else h.set(zoomAt(v, 2, pos.x, pos.y, box, h.cfg()), true);
        }
      } else {
        g.lastTap = now;
        g.lastX = pos.x;
        g.lastY = pos.y;
      }
    }
    if (g.pts.size === 0) {
      g.start = undefined;
      h.idle();
    } else begin();
  };
  const click = (e: MouseEvent) => {
    if (performance.now() - suppressClick < 400) {
      e.stopPropagation();
      e.preventDefault();
    }
  };
  const wheel = (e: WheelEvent) => {
    // Ctrl + wheel (and a trackpad pinch) zooms; a plain wheel still scrolls the page.
    if (!e.ctrlKey || !inside(e)) return;
    const box = h.box();
    if (!box) return;
    e.preventDefault();
    const p = local(e);
    h.set(zoomAt(h.get(), Math.exp(-e.deltaY * 0.01), p.x, p.y, box, h.cfg()));
    h.idle();
  };
  const el = h.el;
  el.addEventListener("pointerdown", down, true);
  el.addEventListener("pointermove", move, true);
  el.addEventListener("pointerup", up, true);
  el.addEventListener("pointercancel", up, true);
  el.addEventListener("click", click, true);
  el.addEventListener("wheel", wheel, { passive: false, capture: true });
  return () => {
    el.removeEventListener("pointerdown", down, true);
    el.removeEventListener("pointermove", move, true);
    el.removeEventListener("pointerup", up, true);
    el.removeEventListener("pointercancel", up, true);
    el.removeEventListener("click", click, true);
    el.removeEventListener("wheel", wheel, true);
  };
}
