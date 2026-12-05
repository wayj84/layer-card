import { checkConditions, type MediaMatcher } from "./conditions";
import type { Hass, LayerConfig, LayerSettings, MaskConfig, ResolvedSettings, ShadowConfig } from "./types";
import { toCssLength } from "./units";
import { effectFilter, layerEffects, param } from "./effects";
import { resolveBindings } from "./bind";
import { gradientCss } from "./shape";

const SETTING_KEYS: (keyof LayerSettings)[] = [
  "x", "y", "width", "height", "rotation", "opacity", "background", "color", "tint", "effects",
  "shadow", "blur", "backdrop_blur", "blend_mode", "radius", "mask", "background_gradient", "background_image", "transition", "animation", "interactive", "hidden", "css",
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

  let bg = s.background;
  const img = s.background_image;
  const grad = gradientCss(s.background_gradient);
  if (img?.url) {
    const size = img.fit === "contain" ? "contain" : img.fit === "stretch" ? "100% 100%" : img.fit === "tile" ? "auto" : "cover";
    const rep = img.fit === "tile" ? "repeat" : "no-repeat";
    const under = grad ?? (bg && bg !== "default" && bg !== "transparent" && bg !== "none" ? bg : "transparent");
    bg = `url("${img.url.replace(/"/g, "%22")}") ${img.position || "center"} / ${size} ${rep}, ${under}`;
  } else if (grad) bg = grad;
  if (bg === "transparent" || bg === "none") {
    push("--ha-card-background", "transparent");
    push("--card-background-color", "transparent");
    push("--ha-card-box-shadow", "none");
    push("--ha-card-border-width", "0");
    push("--ha-card-backdrop-filter", "none");
  } else if (bg && bg !== "default") {
    push("--ha-card-background", bg);
    // Only a plain colour goes to --card-background-color: cards also use it as a colour on its own.
    if (!img?.url && !grad) push("--card-background-color", bg);
  }

  if (s.blend_mode && s.blend_mode !== "normal") push("mix-blend-mode", s.blend_mode);
  if (s.radius !== undefined && s.radius !== "" && s.radius !== 0) {
    const r = typeof s.radius === "number" ? `${s.radius}px` : String(s.radius);
    push("border-radius", r);
    push("overflow", "hidden");
    push("--ha-card-border-radius", r);
  }
  if (s.transition && Number(s.transition) > 0) {
    const ms = Number(s.transition);
    push("transition", ["left", "top", "width", "height", "transform", "opacity", "filter", "color", "background"].map((p) => `${p} ${ms}ms ease`).join(", "));
  }
  const anim = animationCss(s.animation);
  if (anim) push("animation", anim);
  if (anim) push("will-change", "rotate, scale, translate, opacity");
  const m = maskCss(s.mask);
  for (const [k, v] of m) push(k, v);
  if (s.interactive === false) push("pointer-events", "none");
  if (!visible || s.hidden) push("display", "none");
  let out = decl.join("; ");
  if (s.css) out += `; ${s.css}`;
  return out;
}

/** Full computation for one layer: visibility + resolved style string. */
export function computeLayer(layer: LayerConfig, index: number, hass: Hass, matchMedia?: MediaMatcher, fxPrefix = "lc-fx") {
  const visible = checkConditions(layer.visibility, hass, matchMedia);
  const settings = resolveBindings(resolveSettings(layer, hass, matchMedia), hass) as ResolvedSettings;
  return { visible, settings, effects: layerEffects(settings), style: layerStyle(settings, visible, index + 1, `${fxPrefix}-${index}`), autoHeight: toCssLength(settings.height, "auto") === "auto" };
}

/** CSS declarations for a layer mask. */
export function maskCss(m: MaskConfig | undefined): [string, string][] {
  if (!m || !m.type) return [];
  const a = m.invert ? "transparent" : "#000";
  const b = m.invert ? "#000" : "transparent";
  const start = Number(m.start ?? 50);
  const end = Number(m.end ?? 100);
  const img = (v: string): [string, string][] => [
    ["-webkit-mask-image", v],
    ["mask-image", v],
  ];
  switch (m.type) {
    case "linear":
      return img(`linear-gradient(${Number(m.angle ?? 180)}deg, ${a} ${start}%, ${b} ${end}%)`);
    case "radial":
      return img(`radial-gradient(closest-side, ${a} ${start}%, ${b} ${end}%)`);
    case "circle":
      return [["clip-path", "circle(50% at 50% 50%)"]];
    case "ellipse":
      return [["clip-path", "ellipse(50% 50% at 50% 50%)"]];
    case "image":
      if (!m.url) return [];
      return [
        ...img(`url("${m.url.replace(/"/g, "%22")}")`),
        ["-webkit-mask-size", "100% 100%"],
        ["mask-size", "100% 100%"],
        ["-webkit-mask-repeat", "no-repeat"],
        ["mask-repeat", "no-repeat"],
      ];
  }
  return [];
}

export const ANIMATIONS: Record<string, { label: string; duration: number }> = {
  spin: { label: "Spin", duration: 2 },
  spin_reverse: { label: "Spin backwards", duration: 2 },
  pulse: { label: "Pulse", duration: 1.2 },
  breathe: { label: "Breathe (fade in and out)", duration: 3 },
  float: { label: "Float up and down", duration: 3 },
  bounce: { label: "Bounce", duration: 1 },
  shake: { label: "Shake", duration: 0.5 },
  wobble: { label: "Wobble", duration: 1.5 },
  blink: { label: "Blink", duration: 1 },
};

/** The CSS animation shorthand for a loop; the keyframes live in the card's styles as lc-<type>. */
export function animationCss(a: { type?: string; duration?: number } | undefined): string | undefined {
  if (!a?.type || a.type === "none" || !ANIMATIONS[a.type]) return undefined;
  const d = Number(a.duration) > 0 ? Number(a.duration) : ANIMATIONS[a.type].duration;
  const ease = a.type.startsWith("spin") ? "linear" : "ease-in-out";
  return `lc-${a.type} ${d}s ${ease} infinite`;
}
