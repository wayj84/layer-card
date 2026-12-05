import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { collectMediaQueries, hasTimeCondition, type MediaMatcher } from "./conditions";
import "./editor";
import { computeLayer } from "./style";
import type { Hass, LayerCardConfig, LayerConfig, LovelaceCard } from "./types";
import { toAspectRatio, toCssLength } from "./units";

export const CARD_VERSION = "0.3.1";

interface CardHelpers {
  createCardElement(config: unknown): LovelaceCard;
}

declare global {
  interface Window {
    loadCardHelpers?: () => Promise<CardHelpers>;
    customCards?: Array<Record<string, unknown>>;
  }
}

interface ChildSlot {
  key: string;
  el?: LovelaceCard;
}

type LayerView = ReturnType<typeof computeLayer>;

/** Validates and normalises a user config. Throws with a readable message on errors. */
export function validateConfig(config: unknown): LayerCardConfig {
  if (!config || typeof config !== "object") throw new Error("Invalid configuration");
  const c = config as LayerCardConfig;
  if (!Array.isArray(c.layers)) throw new Error("layer-card needs a `layers` list");
  c.layers.forEach((l: LayerConfig, i: number) => {
    if (!l || typeof l !== "object") throw new Error(`Layer ${i + 1} is not an object`);
    if (!l.card || typeof l.card !== "object" || !l.card.type)
      throw new Error(`Layer ${i + 1}${l.name ? ` (${l.name})` : ""} needs a \`card\` with a \`type\``);
    if (l.overrides && !Array.isArray(l.overrides)) throw new Error(`Layer ${i + 1}: \`overrides\` must be a list`);
    if (l.visibility && !Array.isArray(l.visibility)) throw new Error(`Layer ${i + 1}: \`visibility\` must be a list`);
  });
  toAspectRatio(c.aspect_ratio);
  toCssLength(c.height);
  return c;
}

export class LayerCard extends LitElement {
  static properties = {
    preview: { type: Boolean, reflect: true },
    _config: { state: true },
    _views: { state: true },
    _size: { state: true },
    _editMode: { state: true },
  };

  preview = false;
  private _config?: LayerCardConfig;
  private _hass?: Hass;
  private _views: LayerView[] = [];
  private _viewKey = "";
  private _slots: ChildSlot[] = [];
  private _helpers?: Promise<CardHelpers>;
  private _media: { mql: MediaQueryList; fn: () => void }[] = [];
  private _clockTimer?: number;
  private _matcher: MediaMatcher = (q) => window.matchMedia(q).matches;

  static getConfigElement(): HTMLElement {
    return document.createElement("layer-card-editor");
  }

  static getStubConfig(): Omit<LayerCardConfig, "type"> {
    return {
      aspect_ratio: "16:9",
      layers: [
        {
          name: "Background",
          card: { type: "markdown", content: " " },
          x: 0, y: 0, width: 100, height: 100,
        },
        {
          name: "Clock",
          card: { type: "clock" },
          x: 5, y: 10, width: 40, height: "auto",
          background: "transparent",
          shadow: { x: 0, y: 4, blur: 12, color: "rgba(0,0,0,0.4)" },
        },
      ],
    };
  }

  setConfig(config: unknown): void {
    const c = validateConfig(config);
    this._config = c;
    this._syncSlots();
    this._listenMedia();
    this._recompute(true);
  }

  set hass(hass: Hass) {
    this._hass = hass;
    this._checkEditMode();
    for (const s of this._slots) if (s.el) s.el.hass = hass;
    this._recompute(false);
  }

  get hass(): Hass | undefined {
    return this._hass;
  }

  getCardSize(): number {
    const h = this._config?.height;
    if (typeof h === "string" && h.endsWith("px")) return Math.max(1, Math.ceil(parseFloat(h) / 50));
    return 6;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 3 };
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._checkEditMode();
    window.addEventListener("location-changed", this._checkEditMode);
    window.addEventListener("popstate", this._checkEditMode);
    this._listenMedia();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("location-changed", this._checkEditMode);
    window.removeEventListener("popstate", this._checkEditMode);
    this._sizeRo?.disconnect();
    this._sizeRo = undefined;
    this._unlistenMedia();
  }

  /** Recomputes every layer's style; re-renders only if something changed. */
  private _recompute(force: boolean): void {
    if (!this._config) return;
    const hass = this._hass ?? ({ states: {} } as Hass);
    let views: LayerView[];
    try {
      views = this._config.layers.map((l, i) => computeLayer(l, i, hass, this._matcher));
    } catch (e) {
      this._error = (e as Error).message;
      this.requestUpdate();
      return;
    }
    this._error = undefined;
    const key = JSON.stringify(views.map((v) => [v.visible, v.style]));
    if (force || key !== this._viewKey) {
      this._viewKey = key;
      this._views = views;
    }
  }

  private _error?: string;
  private _size = { w: 0, h: 0 };
  private _editMode = false;
  private _sizeRo?: ResizeObserver;

  /** The dashboard is in edit mode when its URL has ?edit=1. The editor's own preview never shows the label. */
  private _checkEditMode = (): void => {
    const on = !this.preview && new URLSearchParams(window.location.search).has("edit");
    if (on !== this._editMode) this._editMode = on;
  };

  private _getHelpers(): Promise<CardHelpers> {
    if (!this._helpers) {
      this._helpers = window.loadCardHelpers
        ? window.loadCardHelpers()
        : Promise.reject(new Error("Home Assistant card helpers are not available"));
    }
    return this._helpers;
  }

  /** Keeps child card elements in step with the config, reusing unchanged ones. */
  private _syncSlots(): void {
    const layers = this._config?.layers ?? [];
    const old = new Map<string, ChildSlot[]>();
    for (const s of this._slots) {
      const arr = old.get(s.key) ?? [];
      arr.push(s);
      old.set(s.key, arr);
    }
    this._slots = layers.map((l) => {
      const key = JSON.stringify(l.card);
      const reuse = old.get(key)?.shift();
      if (reuse) return reuse;
      const slot: ChildSlot = { key };
      this._createChild(slot, l);
      return slot;
    });
  }

  private async _createChild(slot: ChildSlot, layer: LayerConfig): Promise<void> {
    try {
      const helpers = await this._getHelpers();
      const el = helpers.createCardElement(layer.card);
      if (this._hass) el.hass = this._hass;
      if (this.preview) el.preview = true;
      el.addEventListener(
        "ll-rebuild",
        (ev) => {
          ev.stopPropagation();
          this._createChild(slot, layer);
        },
        { once: true },
      );
      slot.el = el;
    } catch (e) {
      const div = document.createElement("div") as unknown as LovelaceCard;
      div.className = "child-error";
      div.textContent = `Layer "${layer.name ?? layer.card.type}": ${(e as Error).message}`;
      slot.el = div;
    }
    this.requestUpdate();
  }

  private _listenMedia(): void {
    this._unlistenMedia();
    if (!this._config || !this.isConnected || typeof window.matchMedia !== "function") return;
    const queries = new Set<string>();
    let timed = false;
    for (const l of this._config.layers) {
      collectMediaQueries(l.visibility, queries);
      timed ||= hasTimeCondition(l.visibility);
      for (const o of l.overrides ?? []) {
        collectMediaQueries(o.conditions, queries);
        timed ||= hasTimeCondition(o.conditions);
      }
    }
    if (timed) this._clockTimer = window.setInterval(() => this._recompute(false), 30_000);
    for (const q of queries) {
      const mql = window.matchMedia(q);
      const fn = () => this._recompute(false);
      mql.addEventListener("change", fn);
      this._media.push({ mql, fn });
    }
  }

  private _unlistenMedia(): void {
    for (const { mql, fn } of this._media) mql.removeEventListener("change", fn);
    this._media = [];
    if (this._clockTimer) window.clearInterval(this._clockTimer);
    this._clockTimer = undefined;
  }

  protected updated(changed: PropertyValues): void {
    if (!this._sizeRo) {
      const canvas = this.renderRoot.querySelector(".canvas");
      if (canvas) {
        this._sizeRo = new ResizeObserver(([e]) => {
          const w = Math.round(e.contentRect.width);
          const h = Math.round(e.contentRect.height);
          if (w !== this._size.w || h !== this._size.h) this._size = { w, h };
        });
        this._sizeRo.observe(canvas);
      }
    }
    if (changed.has("preview")) for (const s of this._slots) if (s.el) s.el.preview = this.preview;
  }

  protected render() {
    if (!this._config) return nothing;
    if (this._error) return html`<ha-card><div class="config-error">${this._error}</div></ha-card>`;
    const c = this._config;
    const ratio = toAspectRatio(c.aspect_ratio);
    const height = toCssLength(c.height);
    const canvasStyle = height && height !== "auto"
      ? `height: ${height}`
      : `aspect-ratio: ${ratio ?? "16 / 9"}`;
    const bg = c.background;
    const cardStyle = bg === "transparent" || bg === "none"
      ? "--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0"
      : bg && bg !== "default" ? `--ha-card-background: ${bg}` : "";
    return html`
      <ha-card style=${cardStyle}>
        <div class="canvas" style=${canvasStyle}>
          ${this._views.map(
            (v, i) => html`<div
              class="layer ${v.autoHeight ? "auto-height" : "fill"}"
              data-layer=${i}
              style=${v.style}
            >${this._slots[i]?.el ?? nothing}</div>`,
          )}
          ${this._editMode && this._size.w
            ? html`<div class="size-label">${this._size.w} × ${this._size.h} px</div>`
            : nothing}
        </div>
      </ha-card>
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      overflow: hidden;
      height: 100%;
    }
    .canvas {
      position: relative;
      width: 100%;
    }
    .layer {
      position: absolute;
      box-sizing: border-box;
      transform-origin: center center;
    }
    .layer.fill > * {
      display: block;
      width: 100%;
      height: 100%;
      --ha-card-height: 100%;
    }
    .layer.auto-height > * {
      display: block;
      width: 100%;
    }
    .size-label {
      position: absolute;
      right: 6px;
      bottom: 6px;
      z-index: 10000;
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 12px;
      font-family: var(--ha-font-family-body, sans-serif);
      background: rgba(0, 0, 0, 0.65);
      color: #fff;
      pointer-events: none;
    }
    .config-error,
    .child-error {
      padding: 12px 16px;
      color: var(--error-color, #db4437);
      font-size: 14px;
    }
  `;
}

if (!customElements.get("layer-card")) {
  customElements.define("layer-card", LayerCard);
  window.customCards = window.customCards ?? [];
  window.customCards.push({
    type: "layer-card",
    name: "Layer Card",
    description: "Stack cards on top of each other as layers, with opacity, shadow, blur, rotation and conditions.",
    preview: true,
    documentationURL: "https://github.com/wayj84/layer-card",
  });
  console.info(`%c LAYER-CARD %c ${CARD_VERSION} `, "color: white; background: #3b6ee8; font-weight: 700", "color: #3b6ee8");
}
