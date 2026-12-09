import type { LayerConfig } from "./types";

/** Moves a copied layer a little down and right so it doesn't sit exactly on the original. */
export function nudge(l: LayerConfig): LayerConfig {
  const by = (v: unknown, pct: number, px: number): unknown =>
    typeof v === "number"
      ? Math.round((v + pct) * 100) / 100
      : typeof v === "string" && /^-?[\d.]+%$/.test(v.trim())
        ? `${Math.round((parseFloat(v) + pct) * 100) / 100}%`
        : typeof v === "string" && /^-?[\d.]+px$/.test(v.trim())
          ? `${parseFloat(v) + px}px`
          : v;
  if (l.folder || l.share || (l.x === undefined && l.y === undefined)) return l;
  return { ...l, x: by(l.x ?? 0, 2, 16) as LayerConfig["x"], y: by(l.y ?? 0, 2, 16) as LayerConfig["y"] };
}

/** Rounds to two decimals. */
export const r2 = (n: number): number => Math.round(n * 100) / 100;

const plain = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Every leaf path that differs between two configs, with the new value (undefined = removed). */
export function diffPaths(a: unknown, b: unknown, path: string[] = [], out: { path: string[]; value: unknown }[] = []): { path: string[]; value: unknown }[] {
  if (plain(a) && plain(b)) {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diffPaths(a[k], b[k], [...path, k], out);
  } else if (JSON.stringify(a) !== JSON.stringify(b)) out.push({ path, value: b });
  return out;
}

/** Keys a multi-layer edit never copies: what makes each layer itself. */
const OWN = new Set(["name", "id", "parent", "x", "y", "layouts", "folder", "share", "entity", "url", "content", "card"]);
/** What a layer is; settings inside one kind only go to layers of the same kind. */
const KINDS = ["text", "control", "shape", "picture", "video", "adjust", "card"];

/**
 * Applies the change made to one layer (before → after) to another layer: only the settings that changed,
 * so the other layer keeps its own entity, text and so on.
 */
export function applyChange(target: LayerConfig, before: LayerConfig, after: LayerConfig): LayerConfig {
  const t = JSON.parse(JSON.stringify(target)) as Record<string, unknown>;
  for (const { path, value } of diffPaths(before, after)) {
    if (!path.length || OWN.has(path[0]) || (path.length > 1 && OWN.has(path[path.length - 1]))) continue;
    if (KINDS.includes(path[0]) && t[path[0]] === undefined) continue;
    let o = t;
    for (const k of path.slice(0, -1)) {
      if (!plain(o[k])) o[k] = {};
      o = o[k] as Record<string, unknown>;
    }
    const last = path[path.length - 1];
    if (value === undefined) delete o[last];
    else o[last] = JSON.parse(JSON.stringify(value));
  }
  return t as unknown as LayerConfig;
}
