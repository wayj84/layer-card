import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import {
  angleFrom,
  convertUnit,
  fromPx,
  moveItem,
  snapRect,
  unitOf,
  type Rect,
  type Unit,
} from "./geometry";
import type { Condition, Hass, LayerCardConfig, LayerConfig, LayerSettings, Override, ShadowConfig } from "./types";

type Mode = "move" | "rotate" | "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

interface DragState {
  index: number;
  mode: Mode;
  startX: number;
  startY: number;
  rect: Rect;
  layer: LayerConfig;
  W: number;
  H: number;
  pointerId: number;
}

interface PreviewCard extends HTMLElement {
  setConfig(c: unknown): void;
  hass?: Hass;
  preview?: boolean;
  updateComplete?: Promise<unknown>;
}

const fire = (el: HTMLElement, type: string, detail: unknown) =>
  el.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));

const stop = (e: Event) => e.stopPropagation();

const clean = <T extends object>(o: T): T => {
  const out = { ...o } as Record<string, unknown>;
  for (const k of Object.keys(out)) if (out[k] === undefined || out[k] === "") delete out[k];
  return out as T;
};

const HANDLES: Mode[] = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];

export class LayerCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    lovelace: { attribute: false },
    _config: { state: true },
    _selected: { state: true },
    _rects: { state: true },
    _canvas: { state: true },
    _guides: { state: true },
    _panel: { state: true },
    _haReady: { state: true },
    _pickerReady: { state: true },
    _scale: { state: true },
    _dashWidth: { state: true },
    _stageWidth: { state: true },
    _contentH: { state: true },
    _widthMode: { state: true },
    _customWidth: { state: true },
  };

  lovelace?: unknown;
  private _hass?: Hass;
  private _config?: LayerCardConfig;
  private _selected = -1;
  private _rects: Rect[] = [];
  private _canvas: Rect = { left: 0, top: 0, width: 0, height: 0 };
  private _guides: { x: number[]; y: number[] } = { x: [], y: [] };
  private _panel: "settings" | "card" | "picker" = "settings";
  private _haReady = false;
  private _pickerReady = false;
  /** How wide the editor renders the card before shrinking it to fit: the dashboard's width, the editor's, or a set px. */
  private _widthMode: "auto" | "fit" | "custom" = "auto";
  private _customWidth = 1200;
  private _dashWidth = 0;
  private _stageWidth = 0;
  private _contentH = 0;
  private _scale = 1;
  private _origJson?: string;
  private _tick = 0;
  private _drag?: DragState;
  private _dragRow?: number;
  private _preview?: PreviewCard;
  private _timer?: number;
  private _ro?: ResizeObserver;

  set hass(h: Hass | undefined) {
    this._hass = h;
    if (this._preview && h) this._preview.hass = h;
    this.requestUpdate("hass");
  }
  get hass() {
    return this._hass;
  }

  setConfig(config: LayerCardConfig): void {
    this._config = { ...config, layers: [...(config.layers ?? [])] };
    if (this._origJson === undefined) this._origJson = JSON.stringify(config);
    if (this._selected >= this._config.layers.length) this._selected = this._config.layers.length - 1;
    this._updatePreview();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._loadHaEditors();
    this._timer = window.setInterval(() => this._measure(), 400);
    window.addEventListener("keydown", this._onKey);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._timer) window.clearInterval(this._timer);
    window.removeEventListener("keydown", this._onKey);
    this._ro?.disconnect();
  }

  /** Home Assistant's own card editor and picker have no public API; loading a stack card's editor defines them. */
  private async _loadHaEditors(): Promise<void> {
    // The card editor dialog may already have defined the element editor but not the picker,
    // so load the stack editor (which imports both) unless both exist.
    try {
      const missing = () => !customElements.get("hui-card-element-editor") || !customElements.get("hui-card-picker");
      if (missing() && window.loadCardHelpers) {
        const helpers = await window.loadCardHelpers();
        const stack = helpers.createCardElement({ type: "vertical-stack", cards: [] });
        let ctor = stack.constructor as unknown as { getConfigElement?: () => Promise<unknown> };
        if (!ctor.getConfigElement) {
          // The stack card may still be loading; wait for its element to be defined.
          await customElements.whenDefined("hui-vertical-stack-card");
          ctor = customElements.get("hui-vertical-stack-card") as unknown as typeof ctor;
        }
        await ctor.getConfigElement?.();
      }
    } catch {
      /* fall back to YAML */
    }
    this._haReady = !!customElements.get("hui-card-element-editor");
    this._pickerReady = !!customElements.get("hui-card-picker");
  }

  // ---------- config helpers ----------

  private get _layers(): LayerConfig[] {
    return this._config?.layers ?? [];
  }

  private _commit(config: LayerCardConfig, fireEvent = true): void {
    this._config = config;
    this._updatePreview();
    if (fireEvent) fire(this, "config-changed", { config });
  }

  private _setLayers(layers: LayerConfig[], fireEvent = true): void {
    if (!this._config) return;
    this._commit({ ...this._config, layers }, fireEvent);
  }

  private _patchLayer(i: number, patch: Partial<LayerConfig>, fireEvent = true): void {
    const layers = [...this._layers];
    layers[i] = clean({ ...layers[i], ...patch });
    this._setLayers(layers, fireEvent);
  }

  private _patchCard(patch: Partial<LayerCardConfig>): void {
    if (!this._config) return;
    this._commit(clean({ ...this._config, ...patch }));
  }

  private _updatePreview(): void {
    if (!this._config) return;
    if (!this._preview) {
      this._preview = document.createElement("layer-card") as PreviewCard;
      this._preview.preview = true;
    }
    try {
      this._preview.setConfig(this._config);
    } catch {
      /* the card shows the error itself */
    }
    if (this._hass) this._preview.hass = this._hass;
    (this._preview.updateComplete ?? Promise.resolve()).then(() => requestAnimationFrame(() => this._measure()));
  }

  /** Reads each layer's real layout box from the preview card, so the overlay matches it exactly. */
  private _measure(): void {
    const stage = this.renderRoot.querySelector(".stage") as HTMLElement | null;
    const wrap = this.renderRoot.querySelector(".scaler") as HTMLElement | null;
    const root = this._preview?.shadowRoot;
    const canvas = root?.querySelector(".canvas") as HTMLElement | null;
    if (!stage || !wrap || !canvas) return;
    if (this._tick++ % 5 === 0) this._detectDashWidth();
    const stageW = stage.clientWidth;
    if (stageW && stageW !== this._stageWidth) this._stageWidth = stageW;
    const scale = Math.min(1, stageW / this._designWidth()) || 1;
    if (Math.abs(scale - this._scale) > 0.001) this._scale = scale;
    const h = this._preview!.offsetHeight;
    if (h !== this._contentH) this._contentH = h;
    const wr = wrap.getBoundingClientRect();
    const cr = canvas.getBoundingClientRect();
    const sc = this._scale;
    const c = { left: (cr.left - wr.left) / sc, top: (cr.top - wr.top) / sc, width: canvas.clientWidth, height: canvas.clientHeight };
    const rects = this._layers.map((_, i) => {
      const el = root!.querySelector(`.layer[data-layer="${i}"]`) as HTMLElement | null;
      if (!el || el.style.display === "none") return { left: 0, top: 0, width: 0, height: 0 };
      return { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight };
    });
    const same =
      JSON.stringify(c) === JSON.stringify(this._canvas) && JSON.stringify(rects) === JSON.stringify(this._rects);
    if (!same) {
      this._canvas = c;
      this._rects = rects;
    }
    if (!this._ro && canvas) {
      this._ro = new ResizeObserver(() => this._measure());
      this._ro.observe(canvas);
    }
  }

  /** The px width the card is laid out at in the editor. */
  private _designWidth(): number {
    if (this._widthMode === "custom") return Math.max(100, this._customWidth);
    if (this._widthMode === "auto" && this._dashWidth) return this._dashWidth;
    return this._stageWidth || 400;
  }

  /**
   * Finds this card on the dashboard behind the edit dialog and reads its width, so the editor can lay
   * the layers out at the same size. Prefers the card whose config matches the one being edited.
   */
  private _detectDashWidth(): void {
    const found: { el: HTMLElement; json: string; w: number }[] = [];
    const walk = (root: Document | ShadowRoot) => {
      root.querySelectorAll("*").forEach((el) => {
        if (el.tagName === "LAYER-CARD" && el !== this._preview && !(el as PreviewCard).preview) {
          const w = el.getBoundingClientRect().width;
          const cfg = (el as unknown as { _config?: unknown })._config;
          if (w > 0) found.push({ el: el as HTMLElement, json: JSON.stringify(cfg), w });
        }
        if (el.shadowRoot && el !== this) walk(el.shadowRoot);
      });
    };
    try {
      walk(document);
    } catch {
      return;
    }
    const match = found.find((f) => f.json === this._origJson) ?? (found.length === 1 ? found[0] : undefined);
    const w = Math.round(match?.w ?? 0);
    if (w !== this._dashWidth) this._dashWidth = w;
  }

  // ---------- canvas dragging ----------

  private _startDrag(e: PointerEvent, index: number, mode: Mode): void {
    e.stopPropagation();
    e.preventDefault();
    this._selected = index;
    this._panel = this._panel === "card" || this._panel === "picker" ? this._panel : "settings";
    const layer = this._layers[index];
    if (layer.locked) return;
    const overlay = this.renderRoot.querySelector(".overlay") as HTMLElement;
    overlay.setPointerCapture(e.pointerId);
    this._drag = {
      index,
      mode,
      startX: e.clientX,
      startY: e.clientY,
      rect: { ...this._rects[index] },
      layer: { ...layer },
      W: this._canvas.width,
      H: this._canvas.height,
      pointerId: e.pointerId,
    };
  }

  private _onPointerMove = (e: PointerEvent): void => {
    const d = this._drag;
    if (!d || e.pointerId !== d.pointerId) return;
    const dx = (e.clientX - d.startX) / this._scale;
    const dy = (e.clientY - d.startY) / this._scale;
    const r = d.rect;
    const l = d.layer;
    const patch: Partial<LayerSettings> = {};
    const min = 12;
    if (d.mode === "move") {
      let left = r.left + dx;
      let top = r.top + dy;
      if (!e.altKey) {
        const xs = [0, d.W / 2, d.W];
        const ys = [0, d.H / 2, d.H];
        this._rects.forEach((o, i) => {
          if (i === d.index || !o.width) return;
          xs.push(o.left, o.left + o.width / 2, o.left + o.width);
          ys.push(o.top, o.top + o.height / 2, o.top + o.height);
        });
        const s = snapRect({ left, top, width: r.width, height: r.height }, xs, ys, 6 / this._scale);
        left = s.left;
        top = s.top;
        this._guides = { x: s.guidesX, y: s.guidesY };
      } else this._guides = { x: [], y: [] };
      patch.x = fromPx(left, d.W, l.x);
      patch.y = fromPx(top, d.H, l.y);
    } else if (d.mode === "rotate") {
      const overlay = (this.renderRoot.querySelector(".overlay") as HTMLElement).getBoundingClientRect();
      const cx = overlay.left + (r.left + r.width / 2) * this._scale;
      const cy = overlay.top + (r.top + r.height / 2) * this._scale;
      patch.rotation = angleFrom(cx, cy, e.clientX, e.clientY, e.shiftKey ? 15 : undefined);
    } else {
      let { left, top, width, height } = r;
      if (d.mode.includes("e")) width = Math.max(min, r.width + dx);
      if (d.mode.includes("s")) height = Math.max(min, r.height + dy);
      if (d.mode.includes("w")) {
        width = Math.max(min, r.width - dx);
        left = r.left + r.width - width;
      }
      if (d.mode.includes("n")) {
        height = Math.max(min, r.height - dy);
        top = r.top + r.height - height;
      }
      if (e.shiftKey && d.mode.length === 2 && r.height > 0) {
        const ratio = r.width / r.height;
        if (width / height > ratio) width = height * ratio;
        else height = width / ratio;
        if (d.mode.includes("w")) left = r.left + r.width - width;
        if (d.mode.includes("n")) top = r.top + r.height - height;
      }
      if (left !== r.left) patch.x = fromPx(left, d.W, l.x);
      if (top !== r.top) patch.y = fromPx(top, d.H, l.y);
      if (width !== r.width) patch.width = fromPx(width, d.W, l.width ?? "100%");
      if (height !== r.height) {
        const hu = unitOf(l.height, "auto");
        patch.height = fromPx(height, d.H, l.height, hu === "auto" ? "px" : hu);
      }
    }
    this._patchLayer(d.index, patch, false);
  };

  private _onPointerUp = (e: PointerEvent): void => {
    const d = this._drag;
    if (!d || e.pointerId !== d.pointerId) return;
    this._drag = undefined;
    this._guides = { x: [], y: [] };
    if (this._config) fire(this, "config-changed", { config: this._config });
  };

  /** Arrow keys nudge the selected layer: 1 unit, or 10 with Shift. */
  private _onKey = (e: KeyboardEvent): void => {
    const path = e.composedPath();
    const overlay = this.renderRoot.querySelector(".overlay");
    if (!overlay || !path.includes(overlay)) return;
    const i = this._selected;
    const l = this._layers[i];
    if (!l || l.locked) return;
    const step = e.shiftKey ? 10 : 1;
    const nudge = (v: LayerConfig["x"], by: number) => {
      if (unitOf(v) === "px") return `${Math.round(parseFloat(String(v)) + by)}px`;
      const n = typeof v === "number" ? v : parseFloat(String(v ?? 0)) || 0;
      const out = Number((n + by).toFixed(1));
      return typeof v === "string" ? `${out}%` : out;
    };
    const map: Record<string, Partial<LayerConfig>> = {
      ArrowLeft: { x: nudge(l.x, -step) },
      ArrowRight: { x: nudge(l.x, step) },
      ArrowUp: { y: nudge(l.y, -step) },
      ArrowDown: { y: nudge(l.y, step) },
    };
    if (!map[e.key]) return;
    e.preventDefault();
    this._patchLayer(i, map[e.key]);
  };

  // ---------- layer list actions ----------

  private _addLayer(): void {
    const layers = [
      ...this._layers,
      { name: `Layer ${this._layers.length + 1}`, card: { type: "markdown", content: "New layer" }, x: 10, y: 10, width: 40, height: "auto" } as LayerConfig,
    ];
    this._selected = layers.length - 1;
    this._setLayers(layers);
    this._panel = "picker";
  }

  private _duplicate(i: number): void {
    const copy = JSON.parse(JSON.stringify(this._layers[i])) as LayerConfig;
    copy.name = `${copy.name ?? "Layer"} copy`;
    const layers = [...this._layers];
    layers.splice(i + 1, 0, copy);
    this._selected = i + 1;
    this._setLayers(layers);
  }

  private _delete(i: number): void {
    const layers = this._layers.filter((_, j) => j !== i);
    this._selected = Math.min(i, layers.length - 1);
    this._setLayers(layers);
  }

  private _move(from: number, to: number): void {
    if (to < 0 || to >= this._layers.length || from === to) return;
    this._setLayers(moveItem(this._layers, from, to));
    this._selected = to;
  }

  // ---------- render ----------

  protected render() {
    if (!this._config) return nothing;
    return html`
      <div class="editor">
        ${this._renderCardSettings()}
        ${this._renderWidthControl()}
        <div class="stage" style="height:${Math.ceil(this._contentH * this._scale)}px">
          <div
            class="scaler"
            style="width:${this._designWidth()}px;transform:scale(${this._scale});--inv:${1 / this._scale}"
          >
            ${this._preview}
            ${this._renderOverlay()}
          </div>
        </div>
        <div class="hint">
          Drag to move. Corners resize (Shift keeps the shape). Top handle rotates (Shift snaps to 15°). Alt turns
          snapping off. Arrow keys nudge.
        </div>
        <div class="panels">
          ${this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
      </div>
    `;
  }

  private _renderWidthControl(): TemplateResult {
    const pct = Math.round(this._scale * 100);
    const label =
      this._widthMode === "auto"
        ? this._dashWidth
          ? `Dashboard width, ${this._dashWidth}px`
          : "Dashboard width (card not found; using editor width)"
        : this._widthMode === "fit"
          ? `Editor width, ${this._stageWidth}px`
          : `${this._customWidth}px`;
    return html`<div class="row width-row">
      <label class="inline">Preview at
        <select .value=${this._widthMode} @change=${(e: Event) => {
          this._widthMode = (e.target as HTMLSelectElement).value as typeof this._widthMode;
          this._detectDashWidth();
          requestAnimationFrame(() => this._measure());
        }}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Editor width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${this._widthMode === "custom"
        ? html`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${(e: Event) => {
              this._customWidth = Number((e.target as HTMLInputElement).value) || 1200;
              requestAnimationFrame(() => this._measure());
            }} /><span class="muted">px</span>`
        : nothing}
      <span class="muted">${label}, shown at ${pct}%</span>
    </div>`;
  }

  private _renderCardSettings(): TemplateResult {
    const c = this._config!;
    const bg = c.background ?? "default";
    const bgMode = bg === "default" || bg === "transparent" ? bg : "custom";
    return html`
      <div class="row card-settings">
        <label>Shape
          <input type="text" placeholder="16:9" .value=${String(c.aspect_ratio ?? "")}
            @change=${(e: Event) => this._patchCard({ aspect_ratio: (e.target as HTMLInputElement).value || undefined })} />
        </label>
        <label>Fixed height
          <input type="text" placeholder="e.g. 320px" .value=${String(c.height ?? "")}
            @change=${(e: Event) => this._patchCard({ height: (e.target as HTMLInputElement).value || undefined })} />
        </label>
        <label>Card background
          <select .value=${bgMode} @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            this._patchCard({ background: v === "custom" ? "#00000080" : v === "default" ? undefined : v });
          }}>
            <option value="default">Default</option>
            <option value="transparent">Transparent</option>
            <option value="custom">Custom</option>
          </select>
        </label>
        ${bgMode === "custom"
          ? html`<label>Colour <input type="text" .value=${bg}
              @change=${(e: Event) => this._patchCard({ background: (e.target as HTMLInputElement).value })} /></label>`
          : nothing}
      </div>
    `;
  }

  private _renderOverlay(): TemplateResult {
    const c = this._canvas;
    return html`
      <div
        class="overlay"
        tabindex="0"
        style="left:${c.left}px;top:${c.top}px;width:${c.width}px;height:${c.height}px"
        @pointermove=${this._onPointerMove}
        @pointerup=${this._onPointerUp}
        @pointercancel=${this._onPointerUp}
        @pointerdown=${() => (this._selected = -1)}
      >
        ${this._layers.map((l, i) => {
          const r = this._rects[i];
          if (!r || !r.width) return nothing;
          const sel = i === this._selected;
          return html`<div
            class="box ${sel ? "selected" : ""} ${l.locked ? "locked" : ""}"
            style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:${i + 1};transform:rotate(${Number(l.rotation ?? 0)}deg)"
            title=${l.name ?? l.card.type}
            @pointerdown=${(e: PointerEvent) => this._startDrag(e, i, "move")}
          >
            ${sel && !l.locked
              ? html`${HANDLES.map(
                  (h) => html`<span class="handle ${h}" @pointerdown=${(e: PointerEvent) => this._startDrag(e, i, h)}></span>`,
                )}<span class="rotate" @pointerdown=${(e: PointerEvent) => this._startDrag(e, i, "rotate")}></span>`
              : nothing}
            ${sel ? html`<span class="tag">${l.name ?? l.card.type}</span>` : nothing}
          </div>`;
        })}
        ${this._guides.x.map((x) => html`<div class="guide v" style="left:${x}px"></div>`)}
        ${this._guides.y.map((y) => html`<div class="guide h" style="top:${y}px"></div>`)}
      </div>
    `;
  }

  private _renderLayersPanel(): TemplateResult {
    const n = this._layers.length;
    const order = this._layers.map((_, i) => n - 1 - i);
    const sel = this._selected;
    return html`
      <div class="panel layers">
        <div class="panel-title">Layers <span class="muted">top first</span></div>
        <div class="list">
          ${order.map((i) => {
            const l = this._layers[i];
            return html`<div
              class="layer-row ${i === sel ? "selected" : ""}"
              draggable="true"
              @dragstart=${() => (this._dragRow = i)}
              @dragover=${(e: DragEvent) => e.preventDefault()}
              @drop=${(e: DragEvent) => {
                e.preventDefault();
                if (this._dragRow !== undefined) this._move(this._dragRow, i);
                this._dragRow = undefined;
              }}
              @click=${() => {
                this._selected = i;
                if (this._panel === "picker") this._panel = "settings";
              }}
            >
              <span class="grip" title="Drag to reorder">⋮⋮</span>
              <span class="name ${l.hidden ? "dim" : ""}">${l.name ?? l.card.type}</span>
              <button class="icon ${l.hidden ? "off" : ""}" title=${l.hidden ? "Show" : "Hide"}
                @click=${(e: Event) => { e.stopPropagation(); this._patchLayer(i, { hidden: l.hidden ? undefined : true }); }}>
                ${l.hidden ? "◌" : "◉"}
              </button>
              <button class="icon ${l.locked ? "on" : ""}" title=${l.locked ? "Unlock" : "Lock"}
                @click=${(e: Event) => { e.stopPropagation(); this._patchLayer(i, { locked: l.locked ? undefined : true }); }}>
                ${l.locked ? "🔒" : "🔓"}
              </button>
            </div>`;
          })}
          ${n === 0 ? html`<div class="muted empty">No layers yet</div>` : nothing}
        </div>
        <div class="actions">
          <button @click=${this._addLayer}>+ Add</button>
          <button ?disabled=${sel < 0} @click=${() => this._duplicate(sel)}>Duplicate</button>
          <button ?disabled=${sel < 0 || sel >= n - 1} @click=${() => this._move(sel, sel + 1)} title="Bring forward">↑</button>
          <button ?disabled=${sel <= 0} @click=${() => this._move(sel, sel - 1)} title="Send backward">↓</button>
          <button class="danger" ?disabled=${sel < 0} @click=${() => this._delete(sel)}>Delete</button>
        </div>
      </div>
    `;
  }

  private _renderLayerPanel(): TemplateResult {
    const i = this._selected;
    const l = this._layers[i];
    if (!l) return html`<div class="panel settings"><div class="muted">Select a layer on the canvas or in the list.</div></div>`;
    return html`
      <div class="panel settings">
        <div class="tabs">
          <button class=${this._panel === "settings" ? "active" : ""} @click=${() => (this._panel = "settings")}>Layer</button>
          <button class=${this._panel === "card" ? "active" : ""} @click=${() => (this._panel = "card")}>Card</button>
          <button class=${this._panel === "picker" ? "active" : ""} @click=${() => (this._panel = "picker")}>Change card</button>
        </div>
        ${this._panel === "settings" ? this._renderSettings(i, l) : this._panel === "card" ? this._renderCardEditor(i, l) : this._renderPicker(i)}
      </div>
    `;
  }

  private _lengthField(i: number, l: LayerConfig, key: "x" | "y" | "width" | "height", label: string): TemplateResult {
    const v = l[key];
    const allowAuto = key === "height";
    const unit = unitOf(v, key === "height" ? "auto" : "%");
    const basis = key === "x" || key === "width" ? this._canvas.width : this._canvas.height;
    const r = this._rects[i];
    const curPx = r ? (key === "x" ? r.left : key === "y" ? r.top : key === "width" ? r.width : r.height) : 0;
    const num = unit === "auto" ? "" : v === undefined ? (key === "width" ? "100" : "0") : String(parseFloat(String(v)));
    return html`<label class="len">${label}
      <span class="pair">
        <input type="number" step="0.1" .value=${num} ?disabled=${unit === "auto"}
          @change=${(e: Event) => {
            const n = (e.target as HTMLInputElement).value;
            if (n === "") return;
            const value = unit === "px" ? `${n}px` : typeof v === "string" ? `${n}%` : Number(n);
            this._patchLayer(i, { [key]: value });
          }} />
        <select .value=${unit} @change=${(e: Event) => {
          const to = (e.target as HTMLSelectElement).value as Unit;
          this._patchLayer(i, { [key]: convertUnit(v, to, basis, curPx) });
        }}>
          <option value="%">%</option>
          <option value="px">px</option>
          ${allowAuto ? html`<option value="auto">auto</option>` : nothing}
        </select>
      </span>
    </label>`;
  }

  private _range(label: string, value: number, min: number, max: number, step: number, unit: string, set: (n: number) => void): TemplateResult {
    return html`<label class="range">${label}
      <span class="pair">
        <input type="range" min=${min} max=${max} step=${step} .value=${String(value)}
          @input=${(e: Event) => set(Number((e.target as HTMLInputElement).value))} />
        <input type="number" class="small" min=${min} max=${max} step=${step} .value=${String(value)}
          @change=${(e: Event) => set(Number((e.target as HTMLInputElement).value))} />
        <span class="muted">${unit}</span>
      </span>
    </label>`;
  }

  private _renderSettings(i: number, l: LayerConfig): TemplateResult {
    const bg = l.background ?? "default";
    const bgMode = bg === "default" || bg === "transparent" ? bg : "custom";
    const sh: ShadowConfig | undefined = typeof l.shadow === "object" ? l.shadow : undefined;
    const px = (v: unknown) => parseFloat(String(v ?? 0)) || 0;
    const setShadow = (p: Partial<ShadowConfig>) => this._patchLayer(i, { shadow: { ...(sh ?? { x: 0, y: 4, blur: 12, color: "rgba(0,0,0,0.4)" }), ...p } });
    return html`
      <div class="section">
        <label>Name <input type="text" .value=${l.name ?? ""}
          @change=${(e: Event) => this._patchLayer(i, { name: (e.target as HTMLInputElement).value || undefined })} /></label>
      </div>
      <div class="section grid2">
        ${this._lengthField(i, l, "x", "X")}
        ${this._lengthField(i, l, "y", "Y")}
        ${this._lengthField(i, l, "width", "Width")}
        ${this._lengthField(i, l, "height", "Height")}
      </div>
      <div class="section">
        ${this._range("Rotation", Number(l.rotation ?? 0), -180, 180, 1, "°", (n) => this._patchLayer(i, { rotation: n || undefined }))}
        ${this._range("Opacity", Number(l.opacity ?? 1), 0, 1, 0.01, "", (n) => this._patchLayer(i, { opacity: n === 1 ? undefined : n }))}
        ${this._range("Blur", px(l.blur), 0, 30, 0.5, "px", (n) => this._patchLayer(i, { blur: n || undefined }))}
        ${this._range("Backdrop blur", px(l.backdrop_blur), 0, 30, 0.5, "px", (n) => this._patchLayer(i, { backdrop_blur: n || undefined }))}
      </div>
      <div class="section">
        <label>Background
          <select .value=${bgMode} @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            this._patchLayer(i, { background: v === "custom" ? "rgba(0,0,0,0.3)" : v === "default" ? undefined : v });
          }}>
            <option value="default">Card default</option>
            <option value="transparent">Transparent</option>
            <option value="custom">Colour or gradient</option>
          </select>
        </label>
        ${bgMode === "custom"
          ? html`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(bg) ? bg : "#000000"}
                @input=${(e: Event) => this._patchLayer(i, { background: (e.target as HTMLInputElement).value })} />
              <input type="text" .value=${bg} @change=${(e: Event) => this._patchLayer(i, { background: (e.target as HTMLInputElement).value })} />
            </span></label>`
          : nothing}
      </div>
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${!!l.shadow && l.shadow !== "none"}
          @change=${(e: Event) => this._patchLayer(i, { shadow: (e.target as HTMLInputElement).checked ? { x: 0, y: 4, blur: 12, color: "rgba(0,0,0,0.4)" } : undefined })} />
          Drop shadow</label>
        ${sh
          ? html`
              ${this._range("Shadow X", px(sh.x), -50, 50, 1, "px", (n) => setShadow({ x: n }))}
              ${this._range("Shadow Y", px(sh.y), -50, 50, 1, "px", (n) => setShadow({ y: n }))}
              ${this._range("Shadow blur", px(sh.blur), 0, 60, 1, "px", (n) => setShadow({ blur: n }))}
              <label>Shadow colour <input type="text" .value=${sh.color ?? "rgba(0,0,0,0.4)"}
                @change=${(e: Event) => setShadow({ color: (e.target as HTMLInputElement).value })} /></label>`
          : typeof l.shadow === "string" && l.shadow !== "none"
            ? html`<label>Shadow (CSS) <input type="text" .value=${l.shadow}
                @change=${(e: Event) => this._patchLayer(i, { shadow: (e.target as HTMLInputElement).value || undefined })} /></label>`
            : nothing}
      </div>
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${l.interactive !== false}
          @change=${(e: Event) => this._patchLayer(i, { interactive: (e.target as HTMLInputElement).checked ? undefined : false })} />
          Taps reach this layer (untick to let taps pass through)</label>
      </div>
      <details class="section" ?open=${!!l.visibility?.length}>
        <summary>Visibility conditions ${l.visibility?.length ? html`<span class="badge">${l.visibility.length}</span>` : nothing}</summary>
        <div class="muted">The layer shows only when all of these pass.</div>
        ${this._conditionsEditor(l.visibility ?? [], (v) => this._patchLayer(i, { visibility: v.length ? v : undefined }))}
      </details>
      <details class="section" ?open=${!!l.overrides?.length}>
        <summary>Conditional overrides ${l.overrides?.length ? html`<span class="badge">${l.overrides.length}</span>` : nothing}</summary>
        <div class="muted">When a rule's conditions pass, its settings replace the ones above. For each setting the first matching rule wins.</div>
        ${(l.overrides ?? []).map((o, oi) => this._renderOverride(i, l, o, oi))}
        <button @click=${() => this._patchLayer(i, { overrides: [...(l.overrides ?? []), { conditions: [], set: { opacity: 0.5 } }] })}>+ Add override</button>
      </details>
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${l.css ?? ""}
          @change=${(e: Event) => this._patchLayer(i, { css: (e.target as HTMLInputElement).value || undefined })} /></label>
      </details>
    `;
  }

  private _renderOverride(i: number, l: LayerConfig, o: Override, oi: number): TemplateResult {
    const setRule = (patch: Partial<Override> | null) => {
      const list = [...(l.overrides ?? [])];
      if (patch === null) list.splice(oi, 1);
      else list[oi] = { ...o, ...patch };
      this._patchLayer(i, { overrides: list.length ? list : undefined });
    };
    return html`<div class="override">
      <div class="override-head">
        <strong>Rule ${oi + 1}</strong>
        <button class="danger" @click=${() => setRule(null)}>Remove</button>
      </div>
      <div class="muted">When</div>
      ${this._conditionsEditor(o.conditions ?? [], (v) => setRule({ conditions: v }))}
      <div class="muted">Set (YAML), e.g. opacity, blur, rotation, x, background</div>
      ${this._yaml(o.set ?? {}, (v) => setRule({ set: (v ?? {}) as LayerSettings }))}
    </div>`;
  }

  private _conditionsEditor(value: Condition[], set: (v: Condition[]) => void): TemplateResult {
    if (customElements.get("ha-card-conditions-editor")) {
      return html`<ha-card-conditions-editor
        .hass=${this._hass}
        .conditions=${value}
        @value-changed=${(e: CustomEvent) => {
          e.stopPropagation();
          set(e.detail.value as Condition[]);
        }}
      ></ha-card-conditions-editor>`;
    }
    return this._yaml(value, (v) => set(Array.isArray(v) ? (v as Condition[]) : []));
  }

  private _yaml(value: unknown, set: (v: unknown) => void): TemplateResult {
    if (customElements.get("ha-yaml-editor")) {
      return html`<ha-yaml-editor
        .hass=${this._hass}
        .defaultValue=${value}
        @value-changed=${(e: CustomEvent) => {
          e.stopPropagation();
          if (e.detail.isValid !== false) set(e.detail.value);
        }}
      ></ha-yaml-editor>`;
    }
    return html`<textarea
      .value=${JSON.stringify(value, null, 2)}
      @change=${(e: Event) => {
        try {
          set(JSON.parse((e.target as HTMLTextAreaElement).value));
        } catch {
          /* ignore until valid */
        }
      }}
    ></textarea>`;
  }

  private _renderCardEditor(i: number, l: LayerConfig): TemplateResult {
    if (this._haReady) {
      return html`<hui-card-element-editor
        .hass=${this._hass}
        .lovelace=${this.lovelace}
        .value=${l.card}
        @config-changed=${(e: CustomEvent) => {
          e.stopPropagation();
          if (e.detail?.config) this._patchLayer(i, { card: e.detail.config });
        }}
        @GUImode-changed=${stop}
      ></hui-card-element-editor>`;
    }
    return html`<div class="muted">Home Assistant's card editor isn't available here, so edit this layer's card as YAML.</div>
      ${this._yaml(l.card, (v) => v && typeof v === "object" && (v as { type?: string }).type && this._patchLayer(i, { card: v as LayerConfig["card"] }))}`;
  }

  private _renderPicker(i: number): TemplateResult {
    const setType = (type: string) => {
      const t = type.trim();
      if (!t) return;
      const card = t === "custom:layer-card" ? { type: t, layers: [] } : { type: t };
      this._patchLayer(i, { card: card as LayerConfig["card"] });
      this._panel = "card";
    };
    const quick = ["tile", "entity", "button", "picture", "picture-entity", "markdown", "clock", "weather-forecast", "gauge", "sensor"];
    return html`
      <div class="quick">
        <div class="muted">Pick a card type, or type any card's type (custom cards start with custom:)</div>
        <div class="row">
          ${quick.map((t) => html`<button @click=${() => setType(t)}>${t}</button>`)}
        </div>
        <div class="pair">
          <input type="text" list="lc-custom-types" placeholder="e.g. custom:mushroom-template-card"
            @keydown=${(e: KeyboardEvent) => e.key === "Enter" && setType((e.target as HTMLInputElement).value)} />
          <datalist id="lc-custom-types">
            ${(window.customCards ?? []).map((c) => html`<option value=${`custom:${String(c.type)}`}>${String(c.name ?? c.type)}</option>`)}
          </datalist>
          <button @click=${(e: Event) => setType(((e.target as HTMLElement).previousElementSibling?.previousElementSibling as HTMLInputElement)?.value ?? "")}>Use</button>
        </div>
      </div>
      ${this._pickerReady && this.lovelace
        ? html`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${(e: CustomEvent) => {
              e.stopPropagation();
              if (!e.detail?.config) return;
              this._patchLayer(i, { card: e.detail.config });
              this._panel = "card";
            }}
          ></hui-card-picker>`
        : nothing}
    `;
  }

  static styles = css`
    :host {
      display: block;
      --lc-accent: var(--primary-color, #03a9f4);
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .stage {
      position: relative;
      user-select: none;
      overflow: hidden;
    }
    .scaler {
      position: absolute;
      left: 0;
      top: 0;
      transform-origin: 0 0;
    }
    .scaler > layer-card {
      display: block;
      width: 100%;
    }
    .handle,
    .rotate,
    .tag {
      scale: var(--inv, 1);
    }
    .width-row {
      align-items: center;
      margin-top: 0;
    }
    label.inline {
      flex-direction: row;
      align-items: center;
      gap: 6px;
    }
    .scaler > layer-card {
      pointer-events: none;
    }
    .overlay {
      position: absolute;
      outline: none;
      touch-action: none;
    }
    .box {
      position: absolute;
      box-sizing: border-box;
      border: calc(1px * var(--inv, 1)) dashed rgba(127, 127, 127, 0.6);
      cursor: move;
      transform-origin: center center;
    }
    .box:hover {
      border-color: var(--lc-accent);
    }
    .box.locked {
      cursor: default;
      border-style: dotted;
    }
    .box.selected {
      border: calc(2px * var(--inv, 1)) solid var(--lc-accent);
    }
    .handle {
      position: absolute;
      width: 10px;
      height: 10px;
      background: var(--card-background-color, #fff);
      border: 2px solid var(--lc-accent);
      box-sizing: border-box;
      border-radius: 2px;
    }
    .handle.nw { left: -6px; top: -6px; cursor: nwse-resize; }
    .handle.n { left: calc(50% - 5px); top: -6px; cursor: ns-resize; }
    .handle.ne { right: -6px; top: -6px; cursor: nesw-resize; }
    .handle.e { right: -6px; top: calc(50% - 5px); cursor: ew-resize; }
    .handle.se { right: -6px; bottom: -6px; cursor: nwse-resize; }
    .handle.s { left: calc(50% - 5px); bottom: -6px; cursor: ns-resize; }
    .handle.sw { left: -6px; bottom: -6px; cursor: nesw-resize; }
    .handle.w { left: -6px; top: calc(50% - 5px); cursor: ew-resize; }
    .rotate {
      position: absolute;
      left: calc(50% - 6px);
      top: -30px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid var(--lc-accent);
      background: var(--card-background-color, #fff);
      box-sizing: border-box;
      cursor: grab;
    }
    .rotate::after {
      content: "";
      position: absolute;
      left: 3px;
      top: 10px;
      width: 2px;
      height: 16px;
      background: var(--lc-accent);
    }
    .tag {
      position: absolute;
      left: -2px;
      bottom: 100%;
      margin-bottom: 2px;
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 4px;
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      white-space: nowrap;
      pointer-events: none;
    }
    .guide {
      position: absolute;
      background: #ff4081;
      pointer-events: none;
    }
    .guide.v { top: 0; bottom: 0; width: 1px; }
    .guide.h { left: 0; right: 0; height: 1px; }
    .hint,
    .muted {
      color: var(--secondary-text-color, #777);
      font-size: 12px;
    }
    .panels {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: flex-start;
    }
    .panel {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 8px;
      padding: 8px;
      box-sizing: border-box;
    }
    .panel.layers {
      flex: 1 1 200px;
    }
    .panel.settings {
      flex: 2 1 300px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .panel-title {
      font-weight: 600;
      margin-bottom: 6px;
    }
    .layer-row {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 6px;
      border-radius: 6px;
      cursor: pointer;
    }
    .layer-row:hover {
      background: rgba(127, 127, 127, 0.1);
    }
    .layer-row.selected {
      background: rgba(3, 169, 244, 0.15);
      outline: 1px solid var(--lc-accent);
    }
    .grip {
      cursor: grab;
      color: var(--secondary-text-color, #999);
      letter-spacing: -2px;
    }
    .name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dim {
      opacity: 0.5;
    }
    .icon {
      border: none;
      background: none;
      padding: 2px 4px;
      cursor: pointer;
      color: inherit;
      font-size: 13px;
    }
    .icon.off {
      opacity: 0.5;
    }
    .actions,
    .tabs,
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .tabs {
      margin-top: 0;
    }
    button {
      font: inherit;
      font-size: 13px;
      padding: 4px 10px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    button.active {
      border-color: var(--lc-accent);
      color: var(--lc-accent);
      font-weight: 600;
    }
    button.danger {
      color: var(--error-color, #db4437);
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }
    label.check {
      flex-direction: row;
      align-items: center;
      gap: 6px;
      color: var(--primary-text-color, #222);
      font-size: 13px;
    }
    .card-settings label {
      flex: 1 1 120px;
    }
    .pair {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    input[type="text"],
    input[type="number"],
    select,
    textarea {
      font: inherit;
      font-size: 13px;
      padding: 4px 6px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      min-width: 0;
    }
    .pair input[type="number"] {
      flex: 1;
      width: 70px;
    }
    .pair input.small {
      flex: 0 0 64px;
    }
    .pair input[type="range"] {
      flex: 1;
    }
    textarea {
      width: 100%;
      min-height: 80px;
      font-family: monospace;
    }
    .section {
      display: flex;
      flex-direction: column;
      gap: 6px;
      border-top: 1px solid var(--divider-color, #eee);
      padding-top: 8px;
    }
    .grid2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    summary {
      cursor: pointer;
      font-weight: 600;
      font-size: 13px;
    }
    .badge {
      display: inline-block;
      min-width: 16px;
      padding: 0 5px;
      border-radius: 8px;
      background: var(--lc-accent);
      color: #fff;
      font-size: 11px;
      text-align: center;
    }
    .override {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .override-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .empty {
      padding: 8px;
    }
    .quick {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 8px;
    }
    .quick .pair input {
      flex: 1;
    }
  `;
}

if (!customElements.get("layer-card-editor")) customElements.define("layer-card-editor", LayerCardEditor);
