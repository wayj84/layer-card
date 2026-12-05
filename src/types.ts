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
  /** Text and icon colour, passed to the card through Home Assistant's theme variables. */
  color?: string | Binding;
  /** Recolours every visible pixel of the layer, keeping its transparency. Older form of a colour overlay effect. */
  tint?: string;
  /** Ordered effects stack, applied top to bottom. */
  effects?: Effect[];
  shadow?: ShadowConfig | string;
  blur?: Length;
  backdrop_blur?: Length;
  interactive?: boolean;
  hidden?: boolean;
  css?: string;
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

export interface Override {
  conditions: Condition[];
  set: LayerSettings;
}

export interface LayerConfig extends LayerSettings {
  name?: string;
  card: Record<string, unknown> & { type: string };
  locked?: boolean;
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
