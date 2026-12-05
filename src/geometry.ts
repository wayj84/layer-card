import type { Length } from "./types";

export type Unit = "%" | "px" | "auto";

/** Which unit a config length uses. Bare numbers are percent. */
export function unitOf(v: Length | undefined, fallback: Unit = "%"): Unit {
  if (v === undefined || v === null || v === "") return fallback;
  if (typeof v === "number") return "%";
  const s = v.trim();
  if (s === "auto") return "auto";
  if (s.endsWith("px")) return "px";
  return "%";
}

const round = (n: number, step: number) => Math.round(n / step) * step;

/**
 * Converts a pixel amount to a config value in the same style as the original:
 * bare numbers stay numbers, "NN%" stays a string, px becomes "NNpx".
 * `basis` is the canvas width or height that % refers to.
 */
export function fromPx(px: number, basis: number, original: Length | undefined, unit?: Unit): Length {
  const u = unit ?? unitOf(original);
  if (u === "px" || basis <= 0) return `${Math.round(px)}px`;
  const pct = Number(round((px / basis) * 100, 0.1).toFixed(1));
  if (typeof original === "string" && original.trim().endsWith("%")) return `${pct}%`;
  return pct;
}

/** Converts a config value to pixels, given the canvas size it is relative to. */
export function toPxValue(v: Length | undefined, basis: number, auto = 0): number {
  if (v === undefined || v === null || v === "") return auto;
  if (typeof v === "number") return (v / 100) * basis;
  const s = v.trim();
  if (s === "auto") return auto;
  if (s.endsWith("px")) return parseFloat(s);
  return (parseFloat(s) / 100) * basis;
}

/** Converts a value to another unit, keeping its size on the current canvas. */
export function convertUnit(v: Length | undefined, to: Unit, basis: number, currentPx: number): Length {
  if (to === "auto") return "auto";
  const px = unitOf(v) === "auto" || v === undefined ? currentPx : toPxValue(v, basis, currentPx);
  if (to === "px") return `${Math.round(px)}px`;
  return Number(round((px / basis) * 100, 0.1).toFixed(1));
}

export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Snaps a moving rect's edges and centre to targets (canvas edges, centre, other layers)
 * within `threshold` px. Returns the adjusted left/top and the guide lines that matched.
 */
export function snapRect(
  r: Rect,
  xTargets: number[],
  yTargets: number[],
  threshold: number,
): { left: number; top: number; guidesX: number[]; guidesY: number[] } {
  const best = (edges: number[], targets: number[]) => {
    let delta = 0;
    let dist = threshold + 1;
    let guide: number | undefined;
    for (const e of edges)
      for (const t of targets) {
        const d = Math.abs(t - e);
        if (d < dist) {
          dist = d;
          delta = t - e;
          guide = t;
        }
      }
    return dist <= threshold ? { delta, guide } : { delta: 0, guide: undefined };
  };
  const bx = best([r.left, r.left + r.width / 2, r.left + r.width], xTargets);
  const by = best([r.top, r.top + r.height / 2, r.top + r.height], yTargets);
  return {
    left: r.left + bx.delta,
    top: r.top + by.delta,
    guidesX: bx.guide === undefined ? [] : [bx.guide],
    guidesY: by.guide === undefined ? [] : [by.guide],
  };
}

/** Angle in degrees from the centre to a point, 0 = straight up, clockwise. */
export function angleFrom(cx: number, cy: number, px: number, py: number, snap?: number): number {
  let deg = (Math.atan2(py - cy, px - cx) * 180) / Math.PI + 90;
  if (deg > 180) deg -= 360;
  if (snap) deg = Math.round(deg / snap) * snap;
  return Math.round(deg);
}

/** Moves item `from` to position `to` in a copy of the list. */
export function moveItem<T>(list: T[], from: number, to: number): T[] {
  const out = [...list];
  const [it] = out.splice(from, 1);
  out.splice(Math.max(0, Math.min(out.length, to)), 0, it);
  return out;
}
