import type { Rect } from "./geometry";
import type { LayerSettings } from "./types";

/**
 * Shared channel between the card editor (the settings form) and the live card preview that
 * Home Assistant shows beside it. Both run in the same page but are not parent and child,
 * so they talk through one object kept on window.
 */
export interface EditBus extends EventTarget {
  /** Number of open Layer Card editors. */
  active: number;
  /** Config JSON the editor holds now; only a preview with this exact config shows the handles. */
  configJson?: string;
  /** Config JSON when the editor opened, to find the same card on the dashboard. */
  origJson?: string;
  selected: number;
  /** Every selected layer, the primary one included, when more than one is selected. */
  multi: number[];
  /** Editor view aids: grid spacing in px (0 = off) and rulers. */
  grid: number;
  rulers: boolean;
  /** Layer cards on the page that are not previews, so the editor can find its card without walking the DOM. */
  cards: Set<HTMLElement & { configJson: string }>;
  /** Width of this card on the dashboard behind the dialog, 0 if not found. */
  dashWidth: number;
  /** Width mode chosen in the editor. */
  widthMode: "auto" | "fit" | "custom";
  customWidth: number;
  /** Layout the preview measured, for unit conversion in the editor. */
  rects: Rect[];
  canvas: { width: number; height: number };
  /** Canvas tool mode: normal handles, Free Transform (Ctrl+T) or Crop (C). */
  mode: "move" | "transform" | "crop";
  /** The gradient being edited in the side panel, so the canvas shows its handles. */
  gradEdit?: { index: number; key: GradKey };
  /** Workspace only: show every layer, ignoring visibility conditions. */
  showAll: boolean;
  /** Device layout being edited ("" = the default one). */
  layout: string;
  /** Scene being edited (Magic Move; "" = the base arrangement). */
  scene: string;
}

/** Which gradient the canvas handles edit: a shape fill, a layer background, a gradient overlay effect, or the card. */
export type GradKey = "shape" | "background" | "card" | `fx:${number}`;

export interface PatchDetail {
  index: number;
  patch: Partial<LayerSettings>;
  /** false while dragging; true once, when the drag ends. */
  commit: boolean;
  /** More layers changed by the same action, such as the rest of a multi-selection being dragged. */
  more?: { index: number; patch: Partial<LayerSettings> }[];
}

export function bus(): EditBus {
  const w = window as unknown as { __layerCardBus?: EditBus };
  if (!w.__layerCardBus) {
    const t = new EventTarget() as EditBus;
    t.active = 0;
    t.selected = -1;
    t.multi = [];
    t.cards = new Set();
    let saved: { grid?: number; rulers?: boolean; showAll?: boolean } = {};
    try {
      saved = JSON.parse(localStorage.getItem("layer-card-view") ?? "{}");
    } catch {
      /* private mode */
    }
    t.grid = Number(saved.grid) || 0;
    t.rulers = !!saved.rulers;
    t.dashWidth = 0;
    t.widthMode = "auto";
    t.customWidth = 1200;
    t.rects = [];
    t.canvas = { width: 0, height: 0 };
    t.mode = "move";
    t.showAll = !!(saved as { showAll?: boolean }).showAll;
    t.layout = "";
    t.scene = "";
    w.__layerCardBus = t;
  }
  return w.__layerCardBus;
}

export function emit(type: "patch" | "select" | "multi" | "state" | "measured" | "context" | "share" | "mode" | "keys" | "edit-text" | "edit-text-request" | "edit-text-end", detail?: unknown): void {
  bus().dispatchEvent(new CustomEvent(type, { detail }));
}
