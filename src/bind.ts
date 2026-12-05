import type { Hass, LayerSettings } from "./types";

/**
 * A setting that follows an entity. With `min`/`max` the entity's number is mapped onto `from`..`to`
 * (clamped); with `map` a state is looked up; otherwise the raw state or attribute is used.
 */
export interface Binding {
  entity: string;
  attribute?: string;
  min?: number;
  max?: number;
  from?: number;
  to?: number;
  /** Unit added to a mapped number for x, y, width and height: "%" (default) or "px". */
  unit?: "%" | "px";
  map?: Record<string, string | number>;
  /** Value to use while the entity is missing or not a number. */
  default?: string | number;
}

export const BINDABLE = ["x", "y", "width", "height", "rotation", "opacity", "background", "color"] as const;
export type BindableKey = (typeof BINDABLE)[number];
const LENGTHS = new Set(["x", "y", "width", "height"]);

export function isBinding(v: unknown): v is Binding {
  return !!v && typeof v === "object" && !Array.isArray(v) && typeof (v as Binding).entity === "string";
}

/** The value a binding gives now, or undefined when it has none. */
export function bindingValue(b: Binding, key: string, hass: Hass): string | number | undefined {
  const st = hass.states?.[b.entity];
  const raw = st ? (b.attribute ? st.attributes?.[b.attribute] : st.state) : undefined;
  if (raw === undefined || raw === null) return b.default;
  if (b.map) {
    const hit = b.map[String(raw)];
    return hit !== undefined ? hit : (b.map["default"] ?? b.default);
  }
  const n = typeof raw === "number" ? raw : parseFloat(String(raw));
  if (b.min !== undefined && b.max !== undefined) {
    if (!isFinite(n)) return b.default;
    const t = b.max === b.min ? 0 : Math.min(1, Math.max(0, (n - b.min) / (b.max - b.min)));
    const from = b.from ?? b.min;
    const to = b.to ?? b.max;
    const out = Number((from + t * (to - from)).toFixed(3));
    if (LENGTHS.has(key)) return b.unit === "px" ? `${out}px` : out;
    return out;
  }
  if (LENGTHS.has(key) || key === "rotation" || key === "opacity") {
    if (!isFinite(n)) return b.default;
    return LENGTHS.has(key) && b.unit === "px" ? `${n}px` : n;
  }
  return String(raw);
}

/** Replaces every bound setting with its current value. */
export function resolveBindings(s: LayerSettings, hass: Hass): LayerSettings {
  let out: LayerSettings | undefined;
  for (const k of BINDABLE) {
    const v = (s as Record<string, unknown>)[k];
    if (!isBinding(v)) continue;
    out ??= { ...s };
    const val = bindingValue(v, k, hass);
    if (val === undefined) delete (out as Record<string, unknown>)[k];
    else (out as Record<string, unknown>)[k] = val;
  }
  return out ?? s;
}
