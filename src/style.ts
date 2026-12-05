import { checkConditions, type MediaMatcher } from "./conditions";
import type { Hass, LayerConfig, LayerSettings, ShadowConfig } from "./types";
import { toCssLength, toPx } from "./units";

const SETTING_KEYS: (keyof LayerSettings)[] = [
  "x", "y", "width", "height", "rotation", "opacity", "background", "color", "tint",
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

function shadowCss(s: ShadowConfig | string | undefined): string | undefined {
  if (s === undefined || s === null || s === "none") return undefined;
  if (typeof s === "string") return `drop-shadow(${s})`;
  return `drop-shadow(${toPx(s.x)} ${toPx(s.y, "4px")} ${toPx(s.blur, "8px")} ${s.color ?? "rgba(0,0,0,0.4)"})`;
}

/** Converts resolved settings into an inline CSS declaration string for the layer wrapper. */
export function layerStyle(s: LayerSettings, visible: boolean, zIndex: number, tintId?: string): string {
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

  const filters: string[] = [];
  // Tint first, so a drop shadow keeps its own colour.
  if (s.tint && tintId) filters.push(`url(#${tintId})`);
  if (s.blur !== undefined && s.blur !== 0 && s.blur !== "0" && s.blur !== "0px") filters.push(`blur(${toPx(s.blur)})`);
  const sh = shadowCss(s.shadow);
  if (sh) filters.push(sh);
  if (filters.length) push("filter", filters.join(" "));
  if (s.backdrop_blur !== undefined && s.backdrop_blur !== 0) {
    const bb = `blur(${toPx(s.backdrop_blur)})`;
    push("backdrop-filter", bb);
    push("-webkit-backdrop-filter", bb);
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
  const settings = resolveSettings(layer, hass, matchMedia);
  return { visible, settings, tint: settings.tint, style: layerStyle(settings, visible, index + 1, `lc-tint-${index}`), autoHeight: toCssLength(settings.height, "auto") === "auto" };
}
