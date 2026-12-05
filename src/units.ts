import type { Length } from "./types";

const LENGTH_RE = /^-?\d+(\.\d+)?(px|%)$/;

/**
 * Turns a config length into CSS.
 * Bare numbers mean percent of the canvas; strings may be "12px", "40%" or "auto".
 */
export function toCssLength(value: Length | undefined, fallback?: string): string | undefined {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value === "number") return `${value}%`;
  const v = value.trim();
  if (v === "auto") return "auto";
  if (/^-?\d+(\.\d+)?$/.test(v)) return `${v}%`;
  if (LENGTH_RE.test(v)) return v;
  throw new Error(`Invalid length "${value}". Use a number, "NNpx", "NN%" or "auto".`);
}

/** Lengths that must be px for CSS filters (blur, shadow offsets). Bare numbers mean px here. */
export function toPx(value: Length | undefined, fallback = "0px"): string {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value === "number") return `${value}px`;
  const v = value.trim();
  if (/^-?\d+(\.\d+)?$/.test(v)) return `${v}px`;
  if (/^-?\d+(\.\d+)?px$/.test(v)) return v;
  throw new Error(`Invalid pixel value "${value}". Use a number or "NNpx".`);
}

/** "16:9", "16/9", 1.5 or "1.5" → CSS aspect-ratio value. */
export function toAspectRatio(value: string | number | undefined): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value === "number") {
    if (value <= 0) throw new Error("aspect_ratio must be positive");
    return String(value);
  }
  const m = value.trim().match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/);
  if (m) return `${m[1]} / ${m[2]}`;
  if (/^\d+(\.\d+)?$/.test(value.trim())) return value.trim();
  throw new Error(`Invalid aspect_ratio "${value}". Use e.g. "16:9".`);
}
