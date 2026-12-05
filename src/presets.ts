/** Screen presets for the fixed-size canvas, in CSS pixels (points), portrait. Approximate device sizes. */
export interface Preset {
  id: string;
  label: string;
  width: number;
  height: number;
  /** Orientation chosen when the preset is picked. */
  orientation: "portrait" | "landscape";
}

export const PRESETS: Preset[] = [
  { id: "iphone", label: "iPhone", width: 393, height: 852, orientation: "portrait" },
  { id: "iphone_max", label: "iPhone Pro Max / Plus", width: 430, height: 932, orientation: "portrait" },
  { id: "ipad_97", label: "iPad, older 9.7\"", width: 768, height: 1024, orientation: "landscape" },
  { id: "ipad_102", label: "iPad, 10.2\"", width: 810, height: 1080, orientation: "landscape" },
  { id: "ipad_11", label: "iPad, newer 11\" / Air", width: 820, height: 1180, orientation: "landscape" },
  { id: "ipad_pro_13", label: "iPad Pro 12.9\" / 13\"", width: 1024, height: 1366, orientation: "landscape" },
  { id: "hd_16_9", label: "16:9 (1920 × 1080)", width: 1080, height: 1920, orientation: "landscape" },
  { id: "4_3", label: "4:3 (1024 × 768)", width: 768, height: 1024, orientation: "landscape" },
];

/** Width and height for a preset in an orientation. */
export function presetSize(p: Preset, orientation: "portrait" | "landscape"): { width: number; height: number } {
  const a = Math.min(p.width, p.height);
  const b = Math.max(p.width, p.height);
  return orientation === "portrait" ? { width: a, height: b } : { width: b, height: a };
}

/**
 * Scale for a fixed-size canvas. "width" fills the card's width; "screen" also keeps the whole canvas
 * within the available height, so nothing scrolls.
 */
export function fitScale(
  design: { width: number; height: number },
  hostWidth: number,
  availHeight: number,
  fit: "width" | "screen" = "width",
): number {
  if (design.width <= 0 || design.height <= 0 || hostWidth <= 0) return 1;
  const sw = hostWidth / design.width;
  if (fit === "screen" && availHeight > 0) return Math.min(sw, availHeight / design.height);
  return sw;
}
