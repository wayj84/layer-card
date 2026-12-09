import { checkConditions, type MediaMatcher } from "./conditions";
import type { Hass, LayerConfig, LayerSettings, MaskConfig, ResolvedSettings, ShadowConfig } from "./types";
import { toCssLength } from "./units";
import { effectFilter, isGhostFx, layerEffects, param } from "./effects";
import { resolveBindings } from "./bind";
import { fade, gradientCss } from "./shape";
import { renderTemplate } from "./template";
import { isRich, sanitizeRich } from "./richtext";
import { luminance, parseColor, pictureDominant } from "./color";

const SETTING_KEYS: (keyof LayerSettings)[] = [
  "x", "y", "width", "height", "rotation", "opacity", "background", "color", "tint", "effects",
  "shadow", "blur", "backdrop_blur", "blend_mode", "radius", "mask", "background_gradient", "background_image", "background_opacity",
  "background_video", "auto_color", "text_shadow", "skew_x", "skew_y", "warp", "crop", "transition", "animation", "interactive", "overflow", "hidden", "css",
];

/** Base settings, then overrides: for each setting the first matching rule wins. */
export function resolveSettings(layer: LayerConfig, hass: Hass, matchMedia?: MediaMatcher, layout?: string, scene?: string): LayerSettings {
  const resolved: LayerSettings = {};
  for (const k of SETTING_KEYS) {
    if (layer[k] !== undefined) (resolved as Record<string, unknown>)[k] = layer[k];
  }
  // A device layout's own position and size replace the default ones.
  const lay = layout ? layer.layouts?.[layout] : undefined;
  if (lay) for (const [k, v] of Object.entries(lay)) if (v !== undefined) (resolved as Record<string, unknown>)[k] = v;
  // The scene showing (Magic Move) over that.
  const sc = scene ? layer.scenes?.[scene] : undefined;
  if (sc) for (const [k, v] of Object.entries(sc)) if (v !== undefined) (resolved as Record<string, unknown>)[k] = v;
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
export function layerStyle(s: ResolvedSettings, visible: boolean, zIndex: number, tintId?: string, clipInside = false, ghostable = false): string {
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
  push("--lc-i", String(zIndex - 1));
  const tf = transformCss(s);
  if (tf) push("transform", tf);
  if (s.opacity !== undefined && s.opacity !== null) push("opacity", String(Math.min(1, Math.max(0, Number(s.opacity)))));

  // Effects stack, in order. SVG-drawn effects point at filters the card renders with ids `${prefix}-N`.
  const filters: string[] = [];
  const backdrops: string[] = [];
  layerEffects(s).forEach((e, j) => {
    if (e.enabled === false || isGhostFx(e, ghostable)) return;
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

  if (s.font) {
    const f = /[,'"]|^var\(/.test(s.font) ? s.font : `'${s.font}', var(--ha-font-family-body, Roboto, sans-serif)`;
    push("font-family", f);
    for (const v of ["--ha-font-family-body", "--ha-font-family-heading", "--paper-font-common-base_-_font-family", "--mdc-typography-font-family", "--primary-font-family"])
      push(v, f);
  }
  if (typeof s.font_scale === "number" && s.font_scale > 0 && s.font_scale !== 1) {
    const k = s.font_scale;
    const sizes: [string, number][] = [["xs", 10], ["s", 12], ["m", 14], ["l", 16], ["xl", 20], ["2xl", 24], ["3xl", 28], ["4xl", 32], ["5xl", 40]];
    for (const [n, px] of sizes) push(`--ha-font-size-${n}`, `${Math.round(px * k * 10) / 10}px`);
    push("--lc-font-scale", String(k));
  }
  if (s.color) {
    push("color", s.color);
    for (const v of ["--primary-text-color", "--secondary-text-color", "--state-icon-color", "--paper-item-icon-color", "--ha-card-header-color", "--mdc-theme-text-primary-on-background"])
      push(v, s.color);
  }

  let bg = s.background;
  const img = s.background_image;
  const op = typeof s.background_opacity === "number" && s.background_opacity < 1 ? Math.max(0, s.background_opacity) : undefined;
  const grad = gradientCss(s.background_gradient, img?.url ? undefined : op);
  if (img?.url || s.background_video?.url || s.background_video?.entity) {
    // The picture is drawn by a separate element behind the card (see backgroundOf), so it can fade and refresh.
    bg = "transparent-fill";
  } else if (grad) bg = grad;
  if (bg === "transparent" || bg === "none") {
    push("--ha-card-background", "transparent");
    push("--card-background-color", "transparent");
    push("--ha-card-box-shadow", "none");
    push("--ha-card-border-width", "0");
    push("--ha-card-backdrop-filter", "none");
  } else if (bg === "transparent-fill") {
    push("--ha-card-background", "transparent");
    push("--ha-card-backdrop-filter", "none");
  } else if (bg && bg !== "default") {
    const v = grad ? bg : fade(bg, op);
    push("--ha-card-background", v);
    // Only a plain colour goes to --card-background-color: cards also use it as a colour on its own.
    if (!grad) push("--card-background-color", v);
  } else if (op !== undefined) {
    push("--ha-card-background", fade("var(--card-background-color, #fff)", op));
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
  if (anim) for (const [k, v] of animationVars(s.animation)) push(k, v);
  if (anim) push("will-change", "rotate, scale, translate, opacity");
  // With clipInside the card puts crop and mask on an inner wrapper (see clipCss), so effects follow the cut shape.
  if (!clipInside) {
    const c = clipCss(s);
    if (c) decl.push(c);
  }
  if (s.auto_color === "difference") {
    push("color", "#fff");
    for (const v of ["--primary-text-color", "--secondary-text-color", "--state-icon-color"]) push(v, "#fff");
    if (!s.blend_mode || s.blend_mode === "normal") push("mix-blend-mode", "difference");
  }
  if (s.text_shadow) {
    const lum = luminance(parseColor(s.color) ?? [255, 255, 255, 1]);
    push("text-shadow", lum > 0.5 ? "0 1px 3px rgba(0,0,0,0.75), 0 0 8px rgba(0,0,0,0.4)" : "0 1px 3px rgba(255,255,255,0.8), 0 0 8px rgba(255,255,255,0.45)");
  }
  if (s.interactive === false) push("pointer-events", "none");
  if (s.overflow === "scroll") {
    push("overflow", "auto");
    push("overscroll-behavior", "contain");
  } else if (s.overflow === "clip") push("overflow", "hidden");
  if (!visible || s.hidden) push("display", "none");
  let out = decl.join("; ");
  if (s.css) out += `; ${s.css}`;
  return out;
}

/** Rotation and Free Transform slant. Perspective (warp) is added by the card, which knows the layer's size. */
export function transformCss(s: ResolvedSettings): string {
  const t: string[] = [];
  if (s.rotation) t.push(`rotate(${Number(s.rotation)}deg)`);
  if (s.skew_x || s.skew_y) t.push(`skew(${Number(s.skew_x ?? 0)}deg, ${Number(s.skew_y ?? 0)}deg)`);
  return t.join(" ");
}

/** Crop and mask declarations. Applied inside the layer's effects, like Photoshop: effects follow the cut shape. */
export function clipCss(s: ResolvedSettings): string {
  const out: string[] = [];
  const crop = cropCss(s);
  if (crop) out.push(`clip-path: ${crop}`);
  for (const [k, v] of maskCss(s.mask)) if (!(crop && k === "clip-path")) out.push(`${k}: ${v}`);
  return out.join("; ");
}

export function cropCss(s: ResolvedSettings): string | undefined {
  const c = s.crop;
  if (!c) return undefined;
  const v = [c.top, c.right, c.bottom, c.left].map((n) => Math.max(0, Math.min(100, Number(n) || 0)));
  if (!v.some(Boolean)) return undefined;
  const r = s.radius !== undefined && s.radius !== "" && s.radius !== 0 ? ` round ${typeof s.radius === "number" ? `${s.radius}px` : s.radius}` : "";
  return `inset(${v.map((n) => `${n}%`).join(" ")}${r})`;
}

export interface BgInfo {
  url: string;
  fit: string;
  position: string;
  under: string;
  opacity: number;
}

/** The picture background drawn behind a layer (or the whole card), with a refresh stamp when it reloads. */
export function backgroundOf(s: { background?: unknown; background_gradient?: LayerSettings["background_gradient"]; background_image?: LayerSettings["background_image"]; background_opacity?: unknown }, now = Date.now(), hass?: Hass): BgInfo | undefined {
  const img = s.background_image;
  if (!img?.url) return undefined;
  // The address can come from an entity, such as {{ media_player.x.entity_picture }} for album art.
  let url = img.url.includes("{{") ? renderTemplate(img.url, hass) : img.url;
  if (!url) return undefined;
  const mins = Number(img.refresh);
  if (mins > 0) url += `${url.includes("?") ? "&" : "?"}_lc=${Math.floor(now / (mins * 60000))}`;
  const size = img.fit === "contain" ? "contain" : img.fit === "stretch" ? "100% 100%" : img.fit === "tile" ? "auto" : "cover";
  const bg = typeof s.background === "string" ? s.background : undefined;
  const under = gradientCss(s.background_gradient) ?? (bg && bg !== "default" && bg !== "transparent" && bg !== "none" ? bg : "transparent");
  const op = typeof s.background_opacity === "number" ? Math.max(0, Math.min(1, s.background_opacity)) : 1;
  return { url, fit: `${size} ${img.fit === "tile" ? "repeat" : "no-repeat"}`, position: img.position || "center", under, opacity: op };
}

const ADJUST: Record<string, (n: number) => string> = {
  hue: (n) => `hue-rotate(${n}deg)`,
  saturation: (n) => `saturate(${n}%)`,
  grayscale: (n) => `grayscale(${n}%)`,
  invert: (n) => `invert(${n}%)`,
  sepia: (n) => `sepia(${n}%)`,
  brightness: (n) => `brightness(${n}%)`,
  contrast: (n) => `contrast(${n}%)`,
};
export const ADJUST_DEFAULTS: Record<string, { label: string; amount: number; min: number; max: number; unit: string }> = {
  hue: { label: "Hue shift", amount: 90, min: -180, max: 180, unit: "°" },
  colorize: { label: "Colorize", amount: 100, min: 0, max: 100, unit: "%" },
  saturation: { label: "Saturation", amount: 0, min: 0, max: 300, unit: "%" },
  grayscale: { label: "Black and white", amount: 100, min: 0, max: 100, unit: "%" },
  invert: { label: "Invert", amount: 100, min: 0, max: 100, unit: "%" },
  sepia: { label: "Sepia", amount: 100, min: 0, max: 100, unit: "%" },
  brightness: { label: "Brightness", amount: 80, min: 0, max: 300, unit: "%" },
  contrast: { label: "Contrast", amount: 130, min: 0, max: 300, unit: "%" },
};

/** Full computation for one layer: visibility + resolved style string. */
/** The name a `layer-card` action uses for a layer: its id, else its name. */
export function localKey(l: LayerConfig): string | undefined {
  return (l.id as string | undefined) || l.name || undefined;
}

export function computeLayer(
  layer: LayerConfig,
  index: number,
  hass: Hass,
  matchMedia?: MediaMatcher,
  fxPrefix = "lc-fx",
  opts: { layout?: string; scene?: string; fadeHidden?: boolean; color?: string; now?: number; showAll?: boolean; onPicture?: () => void; shownPicture?: string; local?: Map<string, boolean> } = {},
) {
  const visible = opts.showAll || checkConditions(layer.visibility, hass, matchMedia);
  const settings = resolveBindings(resolveSettings(layer, hass, matchMedia, opts.layout, opts.scene), hass) as ResolvedSettings;
  // Shown or hidden by a tap inside the card (a popup, a tab), until the page reloads.
  const key = localKey(layer);
  if (!opts.showAll && key && opts.local?.has(key)) settings.hidden = !opts.local.get(key);
  // Magic Move: a layer the new scene hides fades out first.
  if (opts.fadeHidden && settings.hidden) {
    settings.hidden = undefined;
    settings.opacity = 0;
  }
  // A dominant colour fill becomes a colour overlay in the picture's most dominant colour.
  const fxs = layerEffects(settings);
  if (fxs.some((e) => e.type === "dominant_color")) {
    settings.effects = fxs.map((e) => {
      if (e.type !== "dominant_color") return e;
      const src = readable(opts.shownPicture || dominantSource(layer, settings, hass, opts.now), hass);
      const c = src ? pictureDominant(src, opts.onPicture ?? (() => undefined)) : null;
      return { ...e, type: "color_overlay", color: c || String(param(e, "fallback")), opacity: param(e, "opacity") };
    });
  }
  if (opts.color) settings.color = opts.color;
  // A state animation plays only while its conditions pass.
  const an = settings.animation as { when?: unknown[] } | undefined;
  if (an?.when?.length && !checkConditions(an.when as never, hass, matchMedia)) settings.animation = undefined;
  // Light-on overlays: the picture fades in with the light.
  if (layer.picture?.fade_with) {
    const f = fadeWith(layer.picture.fade_with, hass);
    settings.opacity = (settings.opacity === undefined ? 1 : Number(settings.opacity)) * f;
    if (!settings.transition) settings.transition = 600;
  }
  // Folders and shared spaces keep crop and mask on themselves; other layers clip an inner wrapper.
  const clipInside = !layer.folder && !layer.share;
  // Shapes, text and pictures can draw outer effects as a blended copy behind themselves.
  const ghostable = !!(layer.shape || layer.text || layer.picture || layer.control);
  let style = layerStyle(settings, visible, index + 1, `${fxPrefix}-${index}`, clipInside, ghostable);
  if (layer.folder) {
    // A folder covers the canvas; its children keep their own positions inside it.
    // Its own rotation, slant and perspective are applied by the card around the box its contents fill.
    style += "; left: 0; top: 0; width: 100%; height: 100%; isolation: isolate; pointer-events: none";
    if (!/(^|; )filter:/.test(style)) style += "; filter: opacity(1)";
  }
  const a = layer.adjust;
  if (a) {
    const d = ADJUST_DEFAULTS[a.type];
    const n = Number(a.amount ?? d?.amount ?? 100);
    if (a.type === "colorize") style += `; background: ${fade(a.color || "#ff9800", n / 100)}; mix-blend-mode: color`;
    else if (ADJUST[a.type]) style += `; backdrop-filter: ${ADJUST[a.type](n)}; -webkit-backdrop-filter: ${ADJUST[a.type](n)}`;
    style += "; pointer-events: none";
  }
  return {
    visible,
    settings,
    effects: layerEffects(settings),
    video: layer.video ? renderTemplate(String(layer.video.url ?? ""), hass) : undefined,
    videoPlaying: layer.video ? checkConditions(layer.video.play_when, hass, matchMedia) : true,
    bgVideo: settings.background_video?.url || settings.background_video?.entity
      ? {
          config: settings.background_video,
          url: renderTemplate(String(settings.background_video.url ?? ""), hass),
          playing: checkConditions(settings.background_video.play_when, hass, matchMedia),
        }
      : undefined,
    ghosts: layerEffects(settings).map((e, j) => ({ e, j })).filter(({ e }) => isGhostFx(e, ghostable)),
    style,
    clip: clipInside ? clipCss(settings) : "",
    transform: transformCss(settings),
    bg: backgroundOf(settings, opts.now, hass),
    text: layer.text
      ? isRich(layer.text.content)
        ? sanitizeRich(renderTemplate(sanitizeRich(String(layer.text.content)), hass, true))
        : renderTemplate(String(layer.text.content ?? ""), hass)
      : undefined,
    rich: !!layer.text && isRich(layer.text.content),
    picture: layer.picture?.url ? renderTemplate(layer.picture.url, hass) : undefined,
    autoHeight: !layer.folder && toCssLength(settings.height, "auto") === "auto",
  };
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

/** The settings each loop can tune, with the value it uses when left empty. */
export type AnimParam = "x" | "y" | "scale" | "angle" | "fade" | "brightness" | "glow_size" | "glow_color";
export const ANIMATIONS: Record<string, { label: string; duration: number; params?: Partial<Record<AnimParam, number | string>> }> = {
  spin: { label: "Spin", duration: 2 },
  spin_reverse: { label: "Spin backwards", duration: 2 },
  pulse: { label: "Pulse", duration: 1.2, params: { scale: 1.08 } },
  breathe: { label: "Breathe (fade in and out)", duration: 3, params: { fade: 0.35 } },
  float: { label: "Float up and down", duration: 3, params: { x: 0, y: -6 } },
  bounce: { label: "Bounce", duration: 1, params: { x: 0, y: -15 } },
  shake: { label: "Shake", duration: 0.5, params: { x: 2, y: 0 } },
  wobble: { label: "Wobble", duration: 1.5, params: { angle: 6 } },
  blink: { label: "Blink", duration: 1, params: { fade: 0 } },
  glow: { label: "Glow pulse", duration: 1.5, params: { brightness: 1.5, glow_size: 12, glow_color: "rgba(255, 255, 255, 0.9)" } },
  ring: { label: "Ring (like a bell)", duration: 1.6, params: { angle: 12 } },
  move: { label: "Custom move (you set it)", duration: 2, params: { x: 0, y: -10, scale: 1, angle: 0, fade: 1 } },
};

export const ANIM_EASINGS: Record<string, string> = {
  auto: "Automatic",
  linear: "Steady",
  ease: "Ease",
  "ease-in": "Speed up",
  "ease-out": "Slow down",
  "ease-in-out": "Smooth",
  spring: "Springy",
  steps: "Ticking (steps)",
};

/**
 * The picture a dominant colour fill reads: its own source (a picture address or an entity with a picture),
 * else the layer's picture, its background picture, or the picture of its entity (album art).
 */
export function dominantSource(layer: LayerConfig, s: ResolvedSettings, hass: Hass, now?: number): string | undefined {
  const pic = (id: string) => hass?.states?.[id]?.attributes?.entity_picture as string | undefined;
  if (layer.picture?.url) return renderTemplate(layer.picture.url, hass) || undefined;
  const bg = backgroundOf(s as never, now, hass);
  if (bg?.url) return bg.url;
  const card = layer.card as { entity?: string; image?: string } | undefined;
  for (const id of [layer.entity, card?.entity, layer.control?.entity]) if (id && pic(id)) return pic(id);
  return card?.image ? renderTemplate(card.image, hass) || undefined : undefined;
}

/**
 * A copy of the picture the card may read. Album art from another site (Spotify and the like) can't be read,
 * so when a media player shows it, Home Assistant's own copy (entity_picture_local) is used instead.
 */
export function readable(url: string | undefined, hass: Hass): string | undefined {
  if (!url) return undefined;
  let u = url;
  try {
    const abs = new URL(url, typeof location !== "undefined" ? location.href : "http://localhost/");
    if (typeof location === "undefined" || abs.origin === location.origin || abs.protocol === "data:" || abs.protocol === "blob:") return url;
    u = abs.href;
  } catch {
    return url;
  }
  for (const st of Object.values(hass?.states ?? {})) {
    const a = st.attributes as { entity_picture?: string; entity_picture_local?: string } | undefined;
    if (a?.entity_picture_local && a.entity_picture && (a.entity_picture === url || a.entity_picture === u)) return a.entity_picture_local;
  }
  return url;
}

/** How far a picture fades in with an entity (0 to 1): a light's brightness, or 1 when it is on. */
export function fadeWith(id: string | undefined, hass: Hass): number {
  if (!id) return 1;
  const st = hass?.states?.[id];
  if (!st) return 0;
  const on = ["on", "open", "opening", "playing", "home", "heat", "cool", "heat_cool", "auto", "unlocked"].includes(String(st.state));
  if (!on) return 0;
  const b = Number(st.attributes?.brightness);
  return Number.isFinite(b) && b > 0 ? Math.min(1, b / 255) : 1;
}

/** The CSS animation shorthand for a loop; the keyframes live in the card's styles as lc-<type>. */
export function animationCss(a: AnimationLike | undefined): string | undefined {
  if (!a?.type || a.type === "none" || !ANIMATIONS[a.type]) return undefined;
  const d = Number(a.duration) > 0 ? Number(a.duration) : ANIMATIONS[a.type].duration;
  const e = a.easing && a.easing !== "auto" ? a.easing : a.type.startsWith("spin") ? "linear" : "ease-in-out";
  const ease = e === "spring" ? "cubic-bezier(0.34, 1.56, 0.64, 1)" : e === "steps" ? "steps(8, end)" : e;
  const delay = Number(a.delay) > 0 ? ` ${Number(a.delay)}s` : "";
  const count = Number(a.repeat) > 0 ? String(Math.round(Number(a.repeat))) : "infinite";
  const dir = a.direction === "reverse" || a.direction === "alternate" ? ` ${a.direction}` : "";
  return `lc-${a.type} ${d}s ${ease}${delay} ${count}${dir}${Number(a.repeat) > 0 ? " both" : ""}`;
}

type AnimationLike = { type?: string; duration?: number; delay?: number; easing?: string; direction?: string; repeat?: number } &
  Partial<Record<AnimParam, number | string>>;

/** The custom properties the keyframes read, for the settings the user changed. */
export function animationVars(a: AnimationLike | undefined): [string, string][] {
  if (!a?.type || !ANIMATIONS[a.type]) return [];
  const out: [string, string][] = [];
  const num = (k: AnimParam) => (a[k] === undefined || a[k] === "" || !Number.isFinite(Number(a[k])) ? undefined : Number(a[k]));
  const x = num("x"), y = num("y"), sc = num("scale"), an = num("angle"), f = num("fade"), b = num("brightness"), g = num("glow_size");
  if (x !== undefined) out.push(["--lc-ax", `${x}%`]);
  if (y !== undefined) out.push(["--lc-ay", `${y}%`]);
  if (sc !== undefined) out.push(["--lc-as", String(sc)]);
  if (an !== undefined) out.push(["--lc-ar", `${an}deg`]);
  if (f !== undefined) out.push(["--lc-ao", String(Math.max(0, Math.min(1, f)))]);
  if (b !== undefined) out.push(["--lc-ab", String(b)]);
  if (g !== undefined) out.push(["--lc-gs", `${g}px`]);
  if (typeof a.glow_color === "string" && a.glow_color) out.push(["--lc-gc", a.glow_color]);
  return out;
}
