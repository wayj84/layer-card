import { checkConditions, type MediaMatcher } from "./conditions";
import type { Hass, LayerConfig, LayerSettings, ResolvedSettings, ShadowConfig } from "./types";
import { toCssLength } from "./units";
import { effectFilter, layerEffects, param } from "./effects";
import { resolveBindings } from "./bind";

const SETTING_KEYS: (keyof LayerSettings)[] = [
  "x", "y", "width", "height", "rotation", "opacity", "background", "color", "tint", "effects",
  "shadow", "blur", "backdrop_blur", "interactive", "hidden", "css",
];

/** Base settings, then overrides: for each setting the first matching rule wins. */
export function resolveSettings(layer: LayerConfig, hass: Hass, matchMedia?: MediaMatcher): LayerSettings {
  const resolved: LayerSettings = {};
  for (const k of SETTING_KEYS) {
    if (layer[k] !== undefined) (resolved as Record<string, unknown>)[k] = layer[k];
  }
  const taken = new Set<string>();
  for (const rule of layer.overrides ?? []) {
    if (!checkConditions(rule.conditions, hass, matchMedia)) continue;
    for (const [k, v] of Object.entries(rule.set ?? {})) {
      if (taken.has(k)) continue;
      taken.add(k);
      (resolved as Record<string, unknown>)[k] = v;
    }
  }
  return resolved;
}

/** Converts resolved settings into an inline CSS declaration string for the layer wrapper. */
export function layerStyle(s: ResolvedSettings, visible: boolean, zIndex: number, tintId?: string): string {
  // tintId is the prefix for this layer's SVG filter ids.
  const decl: string[] = [];
  const push = (k: string, v: string | undefined) => {
    if (v !== undefined) decl.push(`${k}: ${v}`);
  };
  push("left", toCssLength(s.x, "0%"));
  push("top", toCssLength(s.y, "0%"));
  push("width", toCssLength(s.width, "100%"));
  const h = toCssLength(s.height, "auto");
  push("height", h);
  push("z-index", String(zIndex));
  if (s.rotation) push("transform", `rotate(${Number(s.rotation)}deg)`);
  if (s.opacity !== undefined && s.opacity !== null) push("opacity", String(Math.min(1, Math.max(0, Number(s.opacity)))));

  // Effects stack, in order. SVG-drawn effects point at filters the card renders with ids `${prefix}-N`.
  const filters: string[] = [];
  const backdrops: string[] = [];
  layerEffects(s).forEach((e, j) => {
    if (e.enabled === false) return;
    if (e.type === "backdrop_blur") {
      backdrops.push(`blur(${Number(param(e, "amount")) || 0}px)`);
      return;
    }
    const f = effectFilter(e, `${tintId ?? "lc"}-${j}`);
    if (f) filters.push(f);
  });
  if (filters.length) push("filter", filters.join(" "));
  if (backdrops.length) {
    push("backdrop-filter", backdrops.join(" "));
    push("-webkit-backdrop-filter", backdrops.join(" "));
  }

  if (s.color) {
    push("color", s.color);
    for (const v of ["--primary-text-color", "--secondary-text-color", "--state-icon-color", "--paper-item-icon-color", "--ha-card-header-color", "--mdc-theme-text-primary-on-background"])
      push(v, s.color);
  }

  const bg = s.background;
  if (bg === "transparent" || bg === "none") {
    push("--ha-card-background", "transparent");
    push("--card-background-color", "transparent");
    push("--ha-card-box-shadow", "none");
    push("--ha-card-border-width", "0");
    push("--ha-card-backdrop-filter", "none");
  } else if (bg && bg !== "default") {
    push("--ha-card-background", bg);
    push("--card-background-color", bg);
  }

  if (s.interactive === false) push("pointer-events", "none");
  if (!visible || s.hidden) push("display", "none");
  let out = decl.join("; ");
  if (s.css) out += `; ${s.css}`;
  return out;
}

/** Full computation for one layer: visibility + resolved style string. */
export function computeLayer(layer: LayerConfig, index: number, hass: Hass, matchMedia?: MediaMatcher) {
  const visible = checkConditions(layer.visibility, hass, matchMedia);
  const settings = resolveBindings(resolveSettings(layer, hass, matchMedia), hass) as ResolvedSettings;
  return { visible, settings, effects: layerEffects(settings), style: layerStyle(settings, visible, index + 1, `lc-fx-${index}`), autoHeight: toCssLength(settings.height, "auto") === "auto" };
}
