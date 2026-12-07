import { svg, type SVGTemplateResult } from "lit";
import type { Length } from "./types";
import type { GradientConfig } from "./shape";
import { parseColor } from "./color";

/** One entry in a layer's effects stack. Applied top to bottom, like Photoshop layer styles. */
export interface Effect {
  type: EffectType;
  enabled?: boolean;
  [param: string]: unknown;
}

export type EffectType =
  | "drop_shadow"
  | "inner_shadow"
  | "outer_glow"
  | "inner_glow"
  | "stroke"
  | "color_overlay"
  | "dominant_color"
  | "gradient_overlay"
  | "bevel_emboss"
  | "blur"
  | "backdrop_blur"
  | "brightness"
  | "contrast"
  | "saturation"
  | "hue_rotate"
  | "grayscale"
  | "invert"
  | "sepia";

export type ParamKind = "color" | "px" | "number" | "percent" | "angle" | "opacity";

export interface ParamDef {
  key: string;
  label: string;
  kind: ParamKind;
  default: number | string;
  min?: number;
  max?: number;
  step?: number;
}

export interface EffectDef {
  label: string;
  params: ParamDef[];
}

const color = (key: string, label: string, d: string): ParamDef => ({ key, label, kind: "color", default: d });
const px = (key: string, label: string, d: number, min: number, max: number): ParamDef => ({ key, label, kind: "px", default: d, min, max, step: 1 });
const opacity = (d = 1): ParamDef => ({ key: "opacity", label: "Opacity", kind: "opacity", default: d, min: 0, max: 1, step: 0.01 });
const pct = (key: string, label: string, d: number, max = 200): ParamDef => ({ key, label, kind: "percent", default: d, min: 0, max, step: 1 });

export const EFFECTS: Record<EffectType, EffectDef> = {
  drop_shadow: { label: "Drop shadow", params: [color("color", "Colour", "rgba(0,0,0,0.5)"), px("x", "X", 0, -50, 50), px("y", "Y", 4, -50, 50), px("blur", "Blur", 10, 0, 60), opacity(1)] },
  inner_shadow: { label: "Inner shadow", params: [color("color", "Colour", "rgba(0,0,0,0.6)"), px("x", "X", 2, -30, 30), px("y", "Y", 2, -30, 30), px("blur", "Blur", 4, 0, 30), opacity(1)] },
  outer_glow: { label: "Outer glow", params: [color("color", "Colour", "rgba(255,255,200,0.9)"), px("size", "Size", 10, 0, 60), opacity(1)] },
  inner_glow: { label: "Inner glow", params: [color("color", "Colour", "rgba(255,255,255,0.8)"), px("size", "Size", 6, 0, 30), opacity(1)] },
  stroke: { label: "Stroke", params: [color("color", "Colour", "#ffffff"), px("size", "Size", 2, 1, 20), opacity(1)] },
  color_overlay: { label: "Colour overlay", params: [color("color", "Colour", "#ffd600"), opacity(1)] },
  dominant_color: { label: "Dominant colour fill", params: [color("fallback", "Colour until it's known", "#444444"), opacity(1)] },
  gradient_overlay: {
    label: "Gradient overlay",
    params: [opacity(1)],
  },
  bevel_emboss: {
    label: "Bevel and emboss",
    params: [
      px("size", "Size", 3, 1, 20),
      { key: "depth", label: "Depth", kind: "number", default: 3, min: 1, max: 20, step: 0.5 },
      { key: "angle", label: "Light angle", kind: "angle", default: 225, min: 0, max: 360, step: 1 },
      { key: "altitude", label: "Altitude", kind: "angle", default: 40, min: 5, max: 90, step: 1 },
      color("highlight", "Highlight", "#ffffff"),
      opacity(0.8),
    ],
  },
  blur: { label: "Blur", params: [px("amount", "Amount", 3, 0, 40)] },
  backdrop_blur: { label: "Backdrop blur", params: [px("amount", "Amount", 8, 0, 40)] },
  brightness: { label: "Brightness", params: [pct("amount", "Amount", 120, 300)] },
  contrast: { label: "Contrast", params: [pct("amount", "Amount", 130, 300)] },
  saturation: { label: "Saturation", params: [pct("amount", "Amount", 150, 300)] },
  hue_rotate: { label: "Hue rotate", params: [{ key: "amount", label: "Degrees", kind: "angle", default: 90, min: 0, max: 360, step: 1 }] },
  grayscale: { label: "Greyscale", params: [pct("amount", "Amount", 100, 100)] },
  invert: { label: "Invert", params: [pct("amount", "Amount", 100, 100)] },
  sepia: { label: "Sepia", params: [pct("amount", "Amount", 100, 100)] },
};

export function newEffect(type: EffectType): Effect {
  const e: Effect = { type };
  for (const p of EFFECTS[type].params) e[p.key] = p.default;
  if (type === "gradient_overlay") e.gradient = { type: "linear", angle: 90, colors: ["#ff6a00", "#ee0979"] };
  return e;
}

/** A gradient overlay's gradient (older ones have from, to and angle). */
export function overlayGradient(e: Effect): GradientConfig {
  const g = e.gradient as GradientConfig | undefined;
  if (g && Array.isArray(g.colors)) return g;
  return { type: "linear", angle: Number(e.angle ?? 90), colors: [String(e.from ?? "#ff6a00"), String(e.to ?? "#ee0979")] };
}

/** A parameter's value, falling back to its default. */
export function param(e: Effect, key: string): number | string {
  const def = EFFECTS[e.type]?.params.find((p) => p.key === key);
  const v = e[key];
  return v === undefined || v === null || v === "" ? (def?.default ?? 0) : (v as number | string);
}

/** Effects that can mix with the layer's own pixels using a blend mode. */
export const BLENDABLE = new Set<EffectType>(["inner_shadow", "inner_glow", "color_overlay", "dominant_color", "gradient_overlay", "bevel_emboss"]);

/** Effects drawn outside the layer's shape. They can blend only when drawn as their own copy behind the layer. */
export const OUTER_FX = new Set<EffectType>(["drop_shadow", "outer_glow", "stroke"]);

/** Whether an effect is drawn as a separate, blended copy behind the layer (shapes, text and pictures only). */
export function isGhostFx(e: Effect, ghostable: boolean): boolean {
  return ghostable && e.enabled !== false && OUTER_FX.has(e.type) && !!e.blend && e.blend !== "normal";
}

/** A colour at an opacity (0 to 1). */
function faded(c: string, o: number): string {
  return o >= 1 ? c : `color-mix(in srgb, ${c} ${Math.round(Math.max(0, o) * 1000) / 10}%, transparent)`;
}

/** The SVG filter for an outer effect drawn on its own (no layer pixels), for its blended copy. */
export function ghostSvg(e: Effect, id: string): SVGTemplateResult | undefined {
  const n = (k: string) => num(param(e, k));
  const c = (k: string) => String(param(e, k));
  const head = (inner: SVGTemplateResult) =>
    svg`<filter id=${id} x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">${inner}</filter>`;
  switch (e.type) {
    case "drop_shadow":
      return head(svg`<feGaussianBlur in="SourceAlpha" stdDeviation=${n("blur") / 2} result="b" />
        <feOffset in="b" dx=${n("x")} dy=${n("y")} result="o" />
        <feFlood flood-color=${c("color")} flood-opacity=${n("opacity")} result="c" />
        <feComposite in="c" in2="o" operator="in" />`);
    case "outer_glow":
      return head(svg`<feGaussianBlur in="SourceAlpha" stdDeviation=${n("size") / 2} result="b" />
        <feFlood flood-color=${c("color")} flood-opacity=${n("opacity")} result="c" />
        <feComposite in="c" in2="b" operator="in" />`);
    case "stroke":
      return head(svg`<feMorphology in="SourceAlpha" operator="dilate" radius=${n("size")} result="d" />
        <feFlood flood-color=${c("color")} flood-opacity=${n("opacity")} result="c" />
        <feComposite in="c" in2="d" operator="in" result="s" />
        <feComposite in="s" in2="SourceAlpha" operator="out" />`);
    default:
      return undefined;
  }
}

export const BLEND_MODES = ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light",
  "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"];

/** Puts an effect's result `top` over the layer: plain, or mixed with a blend mode, kept inside the layer's shape. */
function over(top: string, blend: unknown) {
  if (!blend || blend === "normal") return svg`<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in=${top} /></feMerge>`;
  return svg`<feBlend in=${top} in2="SourceGraphic" mode=${String(blend)} result="bl" /><feComposite in="bl" in2="SourceAlpha" operator="in" />`;
}

const num = (v: Length | unknown): number => (typeof v === "number" ? v : parseFloat(String(v)) || 0);

/** Effects drawn by an SVG filter; the rest are CSS filter functions. */
const SVG_EFFECTS = new Set<EffectType>(["inner_shadow", "inner_glow", "stroke", "color_overlay", "dominant_color", "gradient_overlay", "bevel_emboss"]);

export const isSvgEffect = (e: Effect) => SVG_EFFECTS.has(e.type);

/** The CSS filter function for one effect; SVG effects point at the filter with `id`. */
export function effectFilter(e: Effect, id: string): string | undefined {
  const n = (k: string) => num(param(e, k));
  switch (e.type) {
    case "drop_shadow":
      if (typeof e.css === "string") return `drop-shadow(${e.css})`;
      return `drop-shadow(${n("x")}px ${n("y")}px ${n("blur")}px ${faded(String(param(e, "color")), n("opacity"))})`;
    case "outer_glow":
      return `drop-shadow(0 0 ${n("size")}px ${faded(String(param(e, "color")), n("opacity"))})`;
    case "blur":
      return `blur(${n("amount")}px)`;
    case "brightness":
      return `brightness(${n("amount")}%)`;
    case "contrast":
      return `contrast(${n("amount")}%)`;
    case "saturation":
      return `saturate(${n("amount")}%)`;
    case "hue_rotate":
      return `hue-rotate(${n("amount")}deg)`;
    case "grayscale":
      return `grayscale(${n("amount")}%)`;
    case "invert":
      return `invert(${n("amount")}%)`;
    case "sepia":
      return `sepia(${n("amount")}%)`;
    case "backdrop_blur":
      return undefined;
    default:
      return SVG_EFFECTS.has(e.type) ? `url(#${id})` : undefined;
  }
}

const esc = (c: string) => c.replace(/'/g, "").replace(/[<>&]/g, "");

/** Colour at position t (0 to 100) along a gradient's stops. */
function colorAt(cols: string[], stops: number[], t: number): string {
  let k = 0;
  while (k < stops.length - 1 && stops[k + 1] < t) k++;
  if (t <= stops[0]) return cols[0];
  if (t >= stops[stops.length - 1]) return cols[cols.length - 1];
  const a = parseColor(cols[k]);
  const b = parseColor(cols[k + 1]);
  if (!a || !b) return cols[k];
  const f = (t - stops[k]) / (stops[k + 1] - stops[k] || 1);
  const m = a.map((v, j) => v + (b[j] - v) * f);
  return `rgba(${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])},${m[3].toFixed(3)})`;
}

/**
 * The gradient as an SVG picture the size of the layer, drawn the way CSS draws the same gradient, so the
 * canvas handles line up with it.
 */
function gradientImage(g: GradientConfig, w: number, h: number): string {
  w = Math.max(1, w);
  h = Math.max(1, h);
  const cols = g.colors.length ? g.colors : ["#000", "#fff"];
  const n = cols.length;
  const stops = cols.map((_, k) => (typeof g.stops?.[k] === "number" ? g.stops![k] : n > 1 ? (k / (n - 1)) * 100 : 0));
  const stopTags = cols.map((c, k) => `<stop offset='${stops[k] / 100}' stop-color='${esc(c)}'/>`).join("");
  let body: string;
  if (g.type === "radial") {
    body = `<defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='${w / 2}' cy='${h / 2}' r='${Math.hypot(w, h) / 2}'>${stopTags}</radialGradient></defs><rect width='${w}' height='${h}' fill='url(#g)'/>`;
  } else if (g.type === "conic") {
    // SVG has no angle gradient: thin wedges, one per degree.
    const R = Math.hypot(w, h);
    const cx = w / 2;
    const cy = h / 2;
    const a0 = Number(g.angle ?? 0);
    const parts: string[] = [];
    for (let d = 0; d < 360; d++) {
      const p = (deg: number) => {
        const r = ((a0 + deg - 90) * Math.PI) / 180;
        return `${(cx + R * Math.cos(r)).toFixed(2)},${(cy + R * Math.sin(r)).toFixed(2)}`;
      };
      parts.push(`<path d='M${cx},${cy}L${p(d)}L${p(d + 1.5)}Z' fill='${esc(colorAt(cols, stops, (d / 360) * 100 + 100 / 720))}'/>`);
    }
    body = parts.join("");
  } else {
    const th = (Number(g.angle ?? 180) * Math.PI) / 180;
    const L = Math.abs(w * Math.sin(th)) + Math.abs(h * Math.cos(th));
    const ex = (Math.sin(th) * L) / 2;
    const ey = (-Math.cos(th) * L) / 2;
    body = `<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='${w / 2 - ex}' y1='${h / 2 - ey}' x2='${w / 2 + ex}' y2='${h / 2 + ey}'>${stopTags}</linearGradient></defs><rect width='${w}' height='${h}' fill='url(#g)'/>`;
  }
  const doc = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}' preserveAspectRatio='none'>${body}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(doc)}`;
}

/** The SVG <filter> for an SVG-drawn effect. */
export function effectSvg(e: Effect, id: string, size?: { width: number; height: number }): SVGTemplateResult | undefined {
  const n = (k: string) => num(param(e, k));
  const c = (k: string) => String(param(e, k));
  switch (e.type) {
    case "inner_shadow":
    case "inner_glow": {
      const glow = e.type === "inner_glow";
      const dx = glow ? 0 : n("x");
      const dy = glow ? 0 : n("y");
      const blur = glow ? n("size") : n("blur");
      return svg`<filter id=${id} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
        <feOffset in="inv" dx=${dx} dy=${dy} result="off" />
        <feGaussianBlur in="off" stdDeviation=${blur / 2} result="b" />
        <feFlood flood-color=${c("color")} flood-opacity=${n("opacity")} result="c" />
        <feComposite in="c" in2="b" operator="in" result="sh" />
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${over("inner", e.blend)}
      </filter>`;
    }
    case "stroke":
      return svg`<filter id=${id} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius=${n("size")} result="d" />
        <feFlood flood-color=${c("color")} flood-opacity=${n("opacity")} result="c" />
        <feComposite in="c" in2="d" operator="in" result="s" />
        <feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>`;
    case "dominant_color":
    case "color_overlay":
      return svg`<filter id=${id} color-interpolation-filters="sRGB">
        <feFlood flood-color=${c(e.type === "dominant_color" ? "fallback" : "color")} flood-opacity=${n("opacity")} result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="o" />
        ${over("o", e.blend)}
      </filter>`;
    case "gradient_overlay":
      return svg`<filter id=${id} x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href=${gradientImage(overlayGradient(e), size?.width || 100, size?.height || 100)} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="g" />
        <feComponentTransfer in="g" result="ga"><feFuncA type="linear" slope=${n("opacity")} /></feComponentTransfer>
        <feComposite in="ga" in2="SourceAlpha" operator="in" result="o" />
        ${over("o", e.blend)}
      </filter>`;
    case "bevel_emboss":
      return svg`<filter id=${id} color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation=${n("size")} result="b" />
        <feSpecularLighting in="b" surfaceScale=${n("depth")} specularConstant="1" specularExponent="18" lighting-color=${c("highlight")} result="spec">
          <feDistantLight azimuth=${n("angle")} elevation=${n("altitude")} />
        </feSpecularLighting>
        <feComposite in="spec" in2="SourceAlpha" operator="in" result="si" />
        <feComponentTransfer in="si" result="sio"><feFuncA type="linear" slope=${n("opacity")} /></feComponentTransfer>
        ${e.blend && e.blend !== "normal" ? over("sio", e.blend) : svg`<feComposite in="SourceGraphic" in2="sio" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />`}
      </filter>`;
    default:
      return undefined;
  }
}

/**
 * The layer's effects in order. Older single settings (shadow, blur, backdrop_blur, tint) become effects
 * when the layer has no `effects` list yet, so existing configs keep working.
 */
export function layerEffects(s: {
  effects?: Effect[];
  shadow?: unknown;
  blur?: Length;
  backdrop_blur?: Length;
  tint?: string;
}): Effect[] {
  if (Array.isArray(s.effects)) return s.effects;
  const out: Effect[] = [];
  if (s.tint) out.push({ type: "color_overlay", color: s.tint, opacity: 1 });
  if (s.blur !== undefined && num(s.blur) !== 0) out.push({ type: "blur", amount: num(s.blur) });
  const sh = s.shadow as { x?: Length; y?: Length; blur?: Length; color?: string } | string | undefined;
  if (sh && sh !== "none") {
    if (typeof sh === "string") out.push({ type: "drop_shadow", css: sh });
    else out.push({ type: "drop_shadow", x: num(sh.x ?? 0), y: num(sh.y ?? 4), blur: num(sh.blur ?? 8), color: sh.color ?? "rgba(0,0,0,0.4)" });
  }
  if (s.backdrop_blur !== undefined && num(s.backdrop_blur) !== 0) out.push({ type: "backdrop_blur", amount: num(s.backdrop_blur) });
  return out;
}
