import { LitElement, css, html, nothing, render as litRender, svg, type PropertyValues } from "lit";
import { effectSvg, isSvgEffect } from "./effects";
import { collectEntities, collectMediaQueries, hasTimeCondition, type MediaMatcher } from "./conditions";
import "./editor";
import "./overlay";
import type { OverlayLayer } from "./overlay";
import { BINDABLE, isBinding } from "./bind";
import { closeExpanded, isExpandedOpen, setExpandedHass } from "./expand";
import { bus, emit, type PatchDetail } from "./bus";
import { fitScale } from "./presets";
import { renderShape } from "./shape";
import type { Rect } from "./geometry";
import { computeLayer } from "./style";
import type { Hass, LayerCardConfig, LayerConfig, LovelaceCard } from "./types";
import { toAspectRatio, toCssLength } from "./units";

export const CARD_VERSION = "0.19.0";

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
    if (l.shape) {
      if (typeof l.shape !== "object" || !l.shape.type) throw new Error(`Layer ${i + 1}: \`shape\` needs a \`type\``);
    } else if (!l.card || typeof l.card !== "object" || !l.card.type)
      throw new Error(`Layer ${i + 1}${l.name ? ` (${l.name})` : ""} needs a \`card\` with a \`type\`, or a \`shape\``);
    if (l.overrides && !Array.isArray(l.overrides)) throw new Error(`Layer ${i + 1}: \`overrides\` must be a list`);
    if (l.visibility && !Array.isArray(l.visibility)) throw new Error(`Layer ${i + 1}: \`visibility\` must be a list`);
  });
  toAspectRatio(c.aspect_ratio);
  toCssLength(c.height);
  return c;
}

let fxCounter = 0;

export class LayerCard extends LitElement {
  static properties = {
    preview: { type: Boolean, reflect: true },
    expanded: { type: Boolean, reflect: true },
    _config: { state: true },
    _views: { state: true },
    _size: { state: true },
    _editMode: { state: true },
    _editing: { state: true },
    _inEditor: { state: true },
    _selected: { state: true },
    _multi: { state: true },
    _rects: { state: true },
    _scale: { state: true },
    _canvasH: { state: true },
    _offsetX: { state: true },
    _offsetY: { state: true },
  };

  preview = false;
  /** True for the copy shown in the big editing view. */
  expanded = false;
  private _config?: LayerCardConfig;
  private _hass?: Hass;
  private _views: LayerView[] = [];
  private _viewKey = "";
  private _slots: ChildSlot[] = [];
  private _helpers?: Promise<CardHelpers>;
  private _media: { mql: MediaQueryList; fn: () => void }[] = [];
  private _clockTimer?: number;
  private _matcher: MediaMatcher = (q) => window.matchMedia(q).matches;
  /** True when this is the preview beside an open Layer Card editor: shows drag handles. */
  private _editing = false;
  /** This is the preview beside an open Layer Card editor (Home Assistant's, or the workspace's). */
  private _inEditor = false;
  private _selected = -1;
  private _multi: number[] = [];
  private _rects: Rect[] = [];
  private _scale = 1;
  private _canvasH = 0;
  private _layoutW = 0;
  private _offsetX = 0;
  private _expandBaseW = 0;
  private _offsetY = 0;
  /** Workspace zoom (0 = fit) and pan, used only in the big editing view. */
  private _zoom = 0;
  private _panX = 0;
  private _panY = 0;
  private _fit = 1;
  /** Unique per card, so filter ids never clash once copied into the page. */
  private _fxPrefix = `lc-fx${++fxCounter}`;
  /** Copy of the SVG filters in the page itself: Safari does not find url(#id) filters inside a shadow root. */
  private _pageDefs?: SVGSVGElement;
  private _hostRo?: ResizeObserver;
  private _editTimer?: number;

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
    this._configJson = JSON.stringify(c);
    this._deps = this._collectDeps(c);
    this._checkEditing();
    this._syncSlots();
    this._listenMedia();
    this._recompute(true);
  }

  set hass(hass: Hass) {
    const prev = this._hass;
    this._hass = hass;
    if (this._inEditor && !this.expanded && isExpandedOpen()) setExpandedHass(hass);
    // Hidden layers catch up when they show again (see _recompute), like Home Assistant's conditional card.
    this._slots.forEach((s, i) => {
      if (s.el && this._views[i]?.visible !== false) s.el.hass = hass;
    });
    if (this._depsChanged(prev, hass)) this._recompute(false);
  }

  /** Entities the layers' conditions and bindings read; undefined means "check on every update". */
  private _deps?: string[];
  private _configJson = "";
  /** The config as JSON, for the editor to recognise this card on the dashboard. */
  get configJson(): string {
    return this._configJson;
  }

  private _collectDeps(c: LayerCardConfig): string[] | undefined {
    const out = new Set<string>();
    for (const l of c.layers) {
      if (!collectEntities(l.visibility, out)) return undefined;
      for (const o of l.overrides ?? []) {
        if (!collectEntities(o.conditions, out)) return undefined;
        for (const v of Object.values(o.set ?? {})) if (isBinding(v)) out.add(v.entity);
      }
      for (const k of BINDABLE) {
        const v = l[k];
        if (isBinding(v)) out.add(v.entity);
      }
    }
    return [...out];
  }

  private _depsChanged(prev: Hass | undefined, next: Hass): boolean {
    if (!prev || !this._deps || prev.user !== next.user) return true;
    for (const id of this._deps) if (prev.states[id] !== next.states[id]) return true;
    return false;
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
    window.addEventListener("resize", this._layout);
    if (!this._hostRo) {
      this._hostRo = new ResizeObserver(() => this._layout());
      this._hostRo.observe(this);
    }
    this._checkEditMode();
    window.addEventListener("location-changed", this._checkEditMode);
    window.addEventListener("popstate", this._checkEditMode);
    this._listenMedia();
    const b = bus();
    if (!this.preview) b.cards.add(this);
    b.addEventListener("select", this._onBusSelect);
    b.addEventListener("multi", this._onBusMulti);
    b.addEventListener("state", this._onBusState);
    this._checkEditing();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("resize", this._layout);
    this._hostRo?.disconnect();
    this._hostRo = undefined;
    window.removeEventListener("location-changed", this._checkEditMode);
    window.removeEventListener("popstate", this._checkEditMode);
    this._sizeRo?.disconnect();
    this._sizeRo = undefined;
    this._unlistenMedia();
    const b = bus();
    b.cards.delete(this);
    b.removeEventListener("select", this._onBusSelect);
    b.removeEventListener("multi", this._onBusMulti);
    b.removeEventListener("state", this._onBusState);
    this._stopEditTimer();
    this._pageDefs?.remove();
    this._pageDefs = undefined;
  }

  // ---------- editing in Home Assistant's preview ----------

  private _onBusSelect = (e: Event): void => {
    if (!this._editing) return;
    this._selected = (e as CustomEvent<number>).detail;
  };

  private _onBusMulti = (e: Event): void => {
    if (!this._editing) return;
    this._multi = (e as CustomEvent<number[]>).detail ?? [];
  };

  private _onOverlayMulti = (e: Event): void => {
    e.stopPropagation();
    const m = (e as CustomEvent<number[]>).detail;
    this._multi = m;
    bus().multi = m;
    emit("multi", m);
  };

  private _onBusState = (): void => {
    if (this.expanded) {
      const b = bus();
      if (b.active === 0) {
        closeExpanded();
        return;
      }
      if (b.configJson && b.configJson !== this._configJson) {
        try {
          this.setConfig(JSON.parse(b.configJson));
        } catch {
          /* keep the last good config */
        }
      }
    }
    this._checkEditing();
    if (this._editing) {
      this._measureEdit();
      this.requestUpdate();
    }
  };

  /** Only the preview whose config matches the open editor's gets the handles. */
  private _checkEditing(): void {
    const b = bus();
    const inEditor = !!this.preview && b.active > 0 && !!this._config && b.configJson === this._configJson;
    if (inEditor !== this._inEditor) {
      this._inEditor = inEditor;
      this._layout();
    }
    // Handles only in the workspace; Home Assistant's own preview stays a clean view of the card.
    const on = inEditor && this.expanded;
    if (on !== this._editing) {
      this._editing = on;
      if (on) {
        this._selected = b.selected;
        this._multi = b.multi;
        this._editTimer = window.setInterval(() => this._measureEdit(), 1000);
      } else {
        this._stopEditTimer();
      }
      this._layout();
    }
  }

  private _stopEditTimer(): void {
    if (this._editTimer) window.clearInterval(this._editTimer);
    this._editTimer = undefined;
  }

  /** Width the canvas is laid out at while editing: the dashboard's, a custom one, or none (fit). */
  private _wantedWidth(): number {
    const b = bus();
    if (b.widthMode === "custom") return Math.max(100, b.customWidth);
    if (b.widthMode === "auto") return b.dashWidth;
    return 0;
  }

  /** Height left for the card on screen below Home Assistant's header. */
  private _availHeight(): number {
    const header = parseFloat(getComputedStyle(this).getPropertyValue("--header-height")) || 56;
    return window.innerHeight - header - 16;
  }

  /**
   * Works out the width the canvas is laid out at and the single scale applied to it.
   * A fixed design size always wins; otherwise the editor's preview may lay out at the dashboard width.
   */
  private _layout = (): void => {
    const c = this._config;
    if (!c) return;
    const hostW = this.clientWidth;
    let layoutW = 0;
    let scale = 1;
    let offsetX = 0;
    let offsetY = 0;
    if (this.expanded) {
      // Workspace: lay out at the design (or dashboard) width; zoom is the user's, or fit to the view.
      const hostH = this.clientHeight || this._availHeight();
      const pad = 48;
      const hasDesign = !!(c.design && c.design.width > 0 && c.design.height > 0);
      layoutW = hasDesign ? c.design!.width : this._wantedWidth() || this._expandBaseW || bus().canvas.width || hostW - pad * 2;
      if (!this._expandBaseW) this._expandBaseW = layoutW;
      const h = hasDesign ? c.design!.height : this._canvasH;
      let fit = Math.min((hostW - pad * 2) / layoutW, h > 0 ? (hostH - pad * 2) / h : Infinity);
      if (!isFinite(fit) || fit <= 0) fit = 1;
      this._fit = fit;
      scale = this._zoom > 0 ? this._zoom : fit;
      offsetX = (hostW - layoutW * scale) / 2 + this._panX;
      offsetY = (hostH - h * scale) / 2 + this._panY;
    } else if (c.design && c.design.width > 0 && c.design.height > 0) {
      layoutW = c.design.width;
      scale = fitScale(c.design, hostW, this._availHeight(), c.fit ?? "width");
      offsetX = Math.max(0, (hostW - c.design.width * scale) / 2);
    } else if (this._inEditor) {
      const want = this._wantedWidth();
      if (want && hostW) {
        layoutW = want;
        scale = Math.min(1, hostW / want);
      }
    }
    if (layoutW !== this._layoutW) this._layoutW = layoutW;
    if (Math.abs(scale - this._scale) > 0.0005) this._scale = scale;
    if (Math.abs(offsetX - this._offsetX) > 0.5) this._offsetX = offsetX;
    if (Math.abs(offsetY - this._offsetY) > 0.5) this._offsetY = offsetY;
    if (this.expanded && Math.abs(scale - this._lastZoomSent) > 0.0005) {
      this._lastZoomSent = scale;
      this.dispatchEvent(new CustomEvent("lc-zoom", { detail: { scale, fit: this._zoom === 0 } }));
    }
    const canvas = this.renderRoot?.querySelector(".canvas") as HTMLElement | null;
    if (canvas && canvas.clientHeight !== this._canvasH) this._canvasH = canvas.clientHeight;
  };

  private _lastZoomSent = 0;

  /** Workspace: zoom to a scale, keeping the point (px, py) of the view still. 0 fits the view. */
  zoomTo(next: number, px?: number, py?: number): void {
    if (!this.expanded) return;
    if (next <= 0) {
      this._zoom = 0;
      this._panX = 0;
      this._panY = 0;
      this._layout();
      return;
    }
    next = Math.min(32, Math.max(0.05, next));
    const s = this._scale || 1;
    const W = this.clientWidth;
    const H = this.clientHeight;
    const x = px ?? W / 2;
    const y = py ?? H / 2;
    // The canvas point under (x, y) stays under it after the zoom.
    const cx = (x - this._offsetX) / s;
    const cy = (y - this._offsetY) / s;
    const h = this._config?.design?.height || this._canvasH;
    this._zoom = next;
    this._panX = x - cx * next - (W - this._layoutW * next) / 2;
    this._panY = y - cy * next - (H - h * next) / 2;
    this._layout();
  }

  zoomBy(factor: number, px?: number, py?: number): void {
    this.zoomTo((this._scale || 1) * factor, px, py);
  }

  panBy(dx: number, dy: number): void {
    if (!this.expanded) return;
    if (this._zoom === 0) this._zoom = this._scale;
    this._panX += dx;
    this._panY += dy;
    this._layout();
  }

  get zoom(): number {
    return this._scale;
  }

  get fitZoom(): number {
    return this._fit;
  }

  private _measureEdit(): void {
    if (!this._editing) return;
    const canvas = this.renderRoot?.querySelector(".canvas") as HTMLElement | null;
    if (!canvas) return;
    this._layout();
    const rects = (this._config?.layers ?? []).map((_, i) => {
      const el = this.renderRoot?.querySelector(`.layer[data-layer="${i}"]`) as HTMLElement | null;
      if (!el || el.style.display === "none") return { left: 0, top: 0, width: 0, height: 0 };
      return { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight };
    });
    if (JSON.stringify(rects) !== JSON.stringify(this._rects)) this._rects = rects;
    const b = bus();
    const cw = { width: canvas.clientWidth, height: canvas.clientHeight };
    if (JSON.stringify(b.rects) !== JSON.stringify(rects) || JSON.stringify(b.canvas) !== JSON.stringify(cw)) {
      b.rects = rects;
      b.canvas = cw;
      emit("measured");
    }
  }

  private _onOverlayPatch = (e: Event): void => {
    e.stopPropagation();
    const d = (e as CustomEvent<PatchDetail>).detail;
    if (!this._config) return;
    const changes = [{ index: d.index, patch: d.patch }, ...(d.more ?? [])].filter((c) => Object.keys(c.patch).length && this._config!.layers[c.index]);
    if (changes.length) {
      const layers = [...this._config.layers];
      for (const c of changes) layers[c.index] = { ...layers[c.index], ...c.patch };
      this._config = { ...this._config, layers };
      this._configJson = JSON.stringify(this._config);
      bus().configJson = this._configJson;
      this._recompute(true);
    }
    emit("patch", d);
  };

  private _onOverlaySelect = (e: Event): void => {
    e.stopPropagation();
    const i = (e as CustomEvent<number>).detail;
    this._selected = i;
    bus().selected = i;
    emit("select", i);
  };

  /** Layers for the drag handles, with values that follow entities replaced by their current values. */
  private _overlayLayers(): OverlayLayer[] {
    return (this._config?.layers ?? []).map((l, i) => {
      const bound = BINDABLE.filter((k) => isBinding(l[k]));
      if (!bound.length) return l as OverlayLayer;
      const s = this._views[i]?.settings ?? {};
      const out: Record<string, unknown> = { ...l, _bound: bound };
      for (const k of bound) out[k] = (s as Record<string, unknown>)[k];
      return out as OverlayLayer;
    });
  }

  /** Recomputes every layer's style; re-renders only if something changed. */
  private _recompute(force: boolean): void {
    if (!this._config) return;
    const hass = this._hass ?? ({ states: {} } as Hass);
    let views: LayerView[];
    try {
      views = this._config.layers.map((l, i) => computeLayer(l, i, hass, this._matcher, this._fxPrefix));
    } catch (e) {
      this._error = (e as Error).message;
      this.requestUpdate();
      return;
    }
    this._error = undefined;
    const key = JSON.stringify(views.map((v) => [v.visible, v.style, v.effects]));
    if (force || key !== this._viewKey) {
      this._viewKey = key;
      // Layers that just became visible get the hass they missed while hidden.
      if (this._hass) views.forEach((v, i) => {
        const el = this._slots[i]?.el;
        if (v.visible && el && (force || this._views[i]?.visible === false)) el.hass = this._hass;
      });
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
      // Shapes are drawn by the card itself, with no child card.
      if (l.shape) return { key: "shape" };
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
      div.textContent = `Layer "${layer.name ?? layer.card?.type}": ${(e as Error).message}`;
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

  private _syncPageDefs(): void {
    const used = this.isConnected && this._views.some((v) => v.effects.some((e) => e.enabled !== false && isSvgEffect(e)));
    if (!used) {
      this._pageDefs?.remove();
      this._pageDefs = undefined;
      return;
    }
    if (!this._pageDefs) {
      this._pageDefs = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      this._pageDefs.setAttribute("aria-hidden", "true");
      this._pageDefs.setAttribute("width", "0");
      this._pageDefs.setAttribute("height", "0");
      this._pageDefs.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      document.body.appendChild(this._pageDefs);
    }
    litRender(
      svg`${this._views.map((v, i) =>
        v.effects.map((e, j) => (e.enabled !== false ? effectSvg(e, `${this._fxPrefix}-${i}-${j}`) ?? nothing : nothing)),
      )}`,
      this._pageDefs,
    );
  }

  /** Zooms each lock-scale layer's card from its base size to the layer's current size. */
  private _scaleRo = new ResizeObserver((entries) => {
    for (const en of entries) {
      const el = en.target as HTMLElement;
      const box = el.firstElementChild as HTMLElement | null;
      const bw = Number(el.dataset.bw);
      const bh = Number(el.dataset.bh);
      if (!box || !bw || !bh) continue;
      box.style.transform = `scale(${el.clientWidth / bw}, ${el.clientHeight / bh})`;
    }
  });

  protected updated(changed: PropertyValues): void {
    this.renderRoot?.querySelectorAll(".scale-locked").forEach((el) => this._scaleRo.observe(el));
    this._syncPageDefs();
    if (!this._sizeRo) {
      const canvas = this.renderRoot?.querySelector(".canvas");
      if (canvas) {
        this._sizeRo = new ResizeObserver(([e]) => {
          const w = Math.round(e.contentRect.width);
          const h = Math.round(e.contentRect.height);
          if (w !== this._size.w || h !== this._size.h) this._size = { w, h };
        });
        this._sizeRo.observe(canvas);
      }
    }
    if (changed.has("preview")) {
      if (this.preview) bus().cards.delete(this);
      else if (this.isConnected) bus().cards.add(this);
      for (const s of this._slots) if (s.el) s.el.preview = this.preview;
      this._checkEditing();
    }
    if (this._editing) requestAnimationFrame(() => this._measureEdit());
    else requestAnimationFrame(() => this._layout());
  }

  protected render() {
    if (!this._config) return nothing;
    if (this._error) return html`<ha-card><div class="config-error">${this._error}</div></ha-card>`;
    const c = this._config;
    const ratio = toAspectRatio(c.aspect_ratio);
    const height = toCssLength(c.height);
    const canvasStyle = c.design && c.design.width > 0 && c.design.height > 0
      ? `height: ${c.design.height}px`
      : height && height !== "auto"
        ? `height: ${height}`
        : `aspect-ratio: ${ratio ?? "16 / 9"}`;
    const bg = c.background;
    const cardStyle = bg === "transparent" || bg === "none"
      ? "--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0"
      : bg && bg !== "default" ? `--ha-card-background: ${bg}` : "";
    const scaled = this._layoutW > 0;
    const ex = this.expanded;
    const scalerStyle = scaled
      ? `width:${this._layoutW}px;transform:scale(${this._scale});${ex ? "" : `margin-left:${this._offsetX}px;`}--inv:${1 / (this._scale || 1)}`
      : "";
    let heightStyle = scaled && this._canvasH ? `; height:${Math.ceil(this._canvasH * this._scale)}px` : "";
    if (ex && scaled) heightStyle += `; width:${this._layoutW * this._scale}px; position:absolute; left:${this._offsetX}px; top:${this._offsetY}px`;
    const d = c.design && c.design.width > 0 && c.design.height > 0 ? c.design : undefined;
    return html`
      <ha-card style=${cardStyle + heightStyle} class="${this._editing ? "editing" : ""} ${this._inEditor ? "in-editor" : ""} ${ex ? "workspace" : ""}">
        <div class="scaler ${scaled ? "scaled" : ""}" style=${scalerStyle}>
        <div class="canvas" style=${canvasStyle}>
          ${this._views.some((v) => v.effects.some((e) => e.enabled !== false && isSvgEffect(e)))
            ? html`<svg class="defs" width="0" height="0" aria-hidden="true">
                ${this._views.map((v, i) =>
                  v.effects.map((e, j) => (e.enabled !== false ? effectSvg(e, `${this._fxPrefix}-${i}-${j}`) ?? nothing : nothing)),
                )}
              </svg>`
            : nothing}
          ${this._views.map(
            (v, i) => {
              const ls = c.layers[i]?.lock_scale;
              const content = c.layers[i]?.shape ? renderShape(c.layers[i].shape!) : (this._slots[i]?.el ?? nothing);
              return ls && ls.width > 0 && ls.height > 0
                ? html`<div class="layer fill scale-locked" data-layer=${i} data-bw=${ls.width} data-bh=${ls.height}
                    style=${v.style.replace(/(^|; )height: auto/, "$1height: " + ls.height + "px")}
                  ><div class="scale-box" style="width:${ls.width}px;height:${ls.height}px">${content}</div></div>`
                : html`<div class="layer ${v.autoHeight ? "auto-height" : "fill"}" data-layer=${i} style=${v.style}>${content}</div>`;
            },
          )}
          ${this._inEditor && d
            ? html`<div class="frame"><span class="frame-label">${d.width} × ${d.height} px</span></div>`
            : nothing}
          ${this._editMode && this._size.w
            ? html`<div class="size-label">${this._size.w} × ${this._size.h} px</div>`
            : nothing}
        </div>
        ${this._editing
          ? html`<layer-card-overlay
              .layers=${this._overlayLayers()}
              .rects=${this._rects}
              .W=${this._rects.length ? (this.renderRoot?.querySelector(".canvas") as HTMLElement | null)?.clientWidth ?? 0 : 0}
              .H=${this._canvasH}
              .scale=${this._scale}
              .selected=${this._selected}
              .multi=${this._multi}
              .grid=${bus().grid}
              .rulers=${bus().rulers}
              @lc-multi=${this._onOverlayMulti}
              @lc-patch=${this._onOverlayPatch}
              @lc-select=${this._onOverlaySelect}
            ></layer-card-overlay>`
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
      display: block;
      overflow: hidden;
      height: 100%;
    }
    ha-card.editing {
      overflow: visible;
      position: relative;
    }
    .expand-btn {
      position: absolute;
      top: -14px;
      right: 8px;
      z-index: 10001;
      padding: 3px 10px;
      border-radius: 12px;
      border: none;
      font: 500 12px var(--ha-font-family-body, sans-serif);
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
      cursor: pointer;
    }
    :host([expanded]) {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    :host([expanded]) ha-card {
      box-shadow: 0 6px 30px rgba(0, 0, 0, 0.35);
    }
    /* In Home Assistant's small preview the canvas clips like the dashboard; the workspace shows the pasteboard. */
    ha-card.in-editor:not(.workspace) .canvas {
      overflow: hidden;
    }
    .frame {
      position: absolute;
      inset: 0;
      z-index: 9999;
      pointer-events: none;
      outline: calc(1px * var(--inv, 1)) solid var(--primary-color, #03a9f4);
    }
    ha-card.workspace .frame {
      box-shadow: 0 0 0 100000px rgba(38, 38, 38, 0.62);
    }
    .frame-label {
      position: absolute;
      left: 0;
      bottom: 100%;
      margin-bottom: calc(4px * var(--inv, 1));
      font: calc(11px * var(--inv, 1)) / 1.2 var(--ha-font-family-body, sans-serif);
      color: var(--primary-color, #03a9f4);
      white-space: nowrap;
    }
    ha-card:not(.workspace) .frame-label {
      display: none;
    }
    ha-card.workspace .frame-label {
      color: #ddd;
    }
    .scaler {
      position: relative;
      width: 100%;
    }
    .scaler.scaled {
      transform-origin: 0 0;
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
    .layer > .shape {
      display: block;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }
    .layer.scale-locked > .scale-box {
      transform-origin: 0 0;
    }
    .layer.scale-locked > .scale-box > * {
      display: block;
      width: 100%;
      height: 100%;
      --ha-card-height: 100%;
    }
    .layer.auto-height > * {
      display: block;
      width: 100%;
    }
    ha-card.editing .layer {
      transition: none !important;
    }
    @keyframes lc-spin {
      to {
        rotate: 360deg;
      }
    }
    @keyframes lc-spin_reverse {
      to {
        rotate: -360deg;
      }
    }
    @keyframes lc-pulse {
      0%, 100% {
        scale: 1;
      }
      50% {
        scale: 1.08;
      }
    }
    @keyframes lc-breathe {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.35;
      }
    }
    @keyframes lc-float {
      0%, 100% {
        translate: 0 0;
      }
      50% {
        translate: 0 -6%;
      }
    }
    @keyframes lc-bounce {
      0%, 100% {
        translate: 0 0;
        animation-timing-function: cubic-bezier(0.3, 0, 0.7, 0);
      }
      50% {
        translate: 0 -15%;
        animation-timing-function: cubic-bezier(0.3, 1, 0.7, 1);
      }
    }
    @keyframes lc-shake {
      0%, 100% {
        translate: 0 0;
      }
      25% {
        translate: -3px 0;
      }
      75% {
        translate: 3px 0;
      }
    }
    @keyframes lc-wobble {
      0%, 100% {
        rotate: 0deg;
      }
      25% {
        rotate: -6deg;
      }
      75% {
        rotate: 6deg;
      }
    }
    @keyframes lc-blink {
      0%, 49% {
        opacity: 1;
      }
      50%, 100% {
        opacity: 0;
      }
    }
    .defs {
      position: absolute;
      width: 0;
      height: 0;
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
