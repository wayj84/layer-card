/** Minimal slice of Home Assistant's `hass` object that the card uses. */
export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface Hass {
  states: Record<string, HassEntity>;
  user?: { id: string; is_admin?: boolean };
  [key: string]: unknown;
}

/** A Home Assistant visibility condition, plus `not` and `attribute` extensions. */
export interface Condition {
  condition?: "state" | "numeric_state" | "screen" | "user" | "time" | "location" | "and" | "or" | "not";
  entity?: string;
  entity_id?: string;
  attribute?: string;
  state?: string | number | (string | number)[];
  state_not?: string | number | (string | number)[];
  above?: number | string;
  below?: number | string;
  media_query?: string;
  users?: string[];
  after?: string;
  before?: string;
  weekdays?: string[];
  locations?: string[];
  away?: boolean;
  conditions?: Condition[];
}

import type { Effect } from "./effects";
import type { Binding } from "./bind";
import type { GradientConfig, ShapeConfig } from "./shape";

export type Length = number | string;

export interface ShadowConfig {
  x?: Length;
  y?: Length;
  blur?: Length;
  color?: string;
}

/** Settings that can be overridden by conditional rules. */
export interface LayerSettings {
  x?: Length | Binding;
  y?: Length | Binding;
  width?: Length | Binding;
  height?: Length | Binding;
  rotation?: number | Binding;
  opacity?: number | Binding;
  background?: string | Binding;
  /** A gradient behind the layer's card (used instead of background). */
  background_gradient?: GradientConfig;
  /** A picture behind the layer's card, from a URL such as /local/photo.jpg. */
  background_image?: BackgroundImage;
  /** Text and icon colour, passed to the card through Home Assistant's theme variables. */
  color?: string | Binding;
  /** Recolours every visible pixel of the layer, keeping its transparency. Older form of a colour overlay effect. */
  tint?: string;
  /** Ordered effects stack, applied top to bottom. */
  effects?: Effect[];
  shadow?: ShadowConfig | string;
  blur?: Length;
  backdrop_blur?: Length;
  /** How the layer mixes with the layers under it (CSS mix-blend-mode), e.g. multiply, screen, overlay. */
  blend_mode?: string;
  /** Rounds the layer's corners and clips its content; a bare number is px. */
  radius?: Length;
  /** Smooth changes: milliseconds for position, size, rotation, opacity and colour changes to ease in. */
  transition?: number;
  /** A looping animation, such as a spinning fan or a pulsing alert. Make it conditional with an override. */
  animation?: AnimationConfig;
  /** Fades or cuts out part of the layer. */
  mask?: MaskConfig;
  interactive?: boolean;
  hidden?: boolean;
  css?: string;
}

export interface AnimationConfig {
  type: "spin" | "spin_reverse" | "pulse" | "breathe" | "float" | "bounce" | "shake" | "blink" | "wobble" | "none";
  /** Seconds for one loop. */
  duration?: number;
}

export interface MaskConfig {
  /** linear: fade along a direction; radial: fade from the centre out; circle/ellipse: cut to that shape; image: use a picture's transparency. */
  type: "linear" | "radial" | "circle" | "ellipse" | "image";
  /** Direction for linear, in degrees (180 = fades towards the bottom). */
  angle?: number;
  /** Where the fade starts and ends, in % (default 50 and 100). */
  start?: number;
  end?: number;
  /** Swap the shown and hidden parts. */
  invert?: boolean;
  url?: string;
}

/** Settings after bindings have been replaced by their current values. */
export type ResolvedSettings = Omit<LayerSettings, "x" | "y" | "width" | "height" | "rotation" | "opacity" | "background" | "color"> & {
  x?: Length;
  y?: Length;
  width?: Length;
  height?: Length;
  rotation?: number;
  opacity?: number;
  background?: string;
  color?: string;
};

export interface BackgroundImage {
  url: string;
  /** cover fills and crops, contain fits inside, stretch distorts to fill, tile repeats. */
  fit?: "cover" | "contain" | "stretch" | "tile";
  /** CSS background-position, e.g. "center" or "top left". */
  position?: string;
}

export interface Override {
  conditions: Condition[];
  set: LayerSettings;
}

export interface LayerConfig extends LayerSettings {
  name?: string;
  /** The card shown in this layer. A layer has a card or a shape. */
  card?: Record<string, unknown> & { type: string };
  /** A drawn shape instead of a card. */
  shape?: ShapeConfig;
  locked?: boolean;
  /**
   * Lock scale: the card is laid out at this base size (px) and zoomed to fill the layer, like a picture,
   * so resizing the layer makes the card's contents bigger or smaller instead of reflowing them.
   */
  lock_scale?: { width: number; height: number };
  /** Layers with the same group name are selected and moved together. */
  group?: string;
  visibility?: Condition[];
  overrides?: Override[];
}

export interface LayerCardConfig {
  type: string;
  aspect_ratio?: string | number;
  height?: Length;
  /**
   * Fixed design size. When set, the canvas is always laid out at width × height px and the whole
   * result is scaled as one piece, so layers keep their relationships on every screen.
   */
  design?: { preset?: string; orientation?: "portrait" | "landscape"; width: number; height: number };
  /** With a design size: "width" fills the card's width, "screen" also fits the screen height. */
  fit?: "width" | "screen";
  /** Background of the layer card itself: "default", "transparent" or any CSS colour. */
  background?: string;
  layers: LayerConfig[];
}

export interface LovelaceCard extends HTMLElement {
  hass?: Hass;
  preview?: boolean;
  setConfig?(config: unknown): void;
  getCardSize?(): number | Promise<number>;
}
