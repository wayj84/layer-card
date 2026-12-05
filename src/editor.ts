import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { bus, emit, type PatchDetail } from "./bus";
import { alignRects, convertUnit, distributeRects, fromPx, moveItem, unitOf, type AlignMode, type Unit } from "./geometry";
import { PRESETS, presetSize } from "./presets";
import { openExpanded } from "./expand";
import { SHAPES, type GradientConfig, type ShapeConfig } from "./shape";
import { ANIMATIONS } from "./style";
import { isBinding, type Binding, type BindableKey } from "./bind";
import type { Condition, Hass, LayerCardConfig, LayerConfig, LayerSettings, Override } from "./types";
import { EFFECTS, layerEffects, newEffect, param, type Effect, type EffectType, type ParamDef } from "./effects";

const fire = (el: HTMLElement, type: string, detail: unknown) =>
  el.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));

const stop = (e: Event) => e.stopPropagation();

const clean = <T extends object>(o: T): T => {
  const out = { ...o } as Record<string, unknown>;
  for (const k of Object.keys(out)) if (out[k] === undefined || out[k] === "") delete out[k];
  return out as T;
};

/**
 * The settings form. Layers are dragged in Home Assistant's own card preview beside it: the card
 * draws the handles there and the two talk through the shared bus (see bus.ts).
 */
export class LayerCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    lovelace: { attribute: false },
    workspace: { type: Boolean, reflect: true },
    _config: { state: true },
    _selected: { state: true },
    _multi: { state: true },
    _note: { state: true },
    _addMenu: { state: true },
    _panel: { state: true },
    _haReady: { state: true },
    _pickerReady: { state: true },
    _dashWidth: { state: true },
    _widthMode: { state: true },
    _customWidth: { state: true },
    _measured: { state: true },
    _fxMenu: { state: true },
    _fxOpen: { state: true },
  };

  lovelace?: unknown;
  /**
   * Home Assistant's card editor only shows an Edit button (the launcher); the full editor lives in the
   * workspace. The launcher passes the workspace's changes on to Home Assistant.
   */
  workspace = false;
  private _hass?: Hass;
  private _config?: LayerCardConfig;
  private _selected = -1;
  private _multi: number[] = [];
  private _styleClip?: Partial<LayerConfig>;
  /** A short message after copy, paste or saving a style. */
  private _note = "";
  private _addMenu = false;
  private _panel: "settings" | "card" | "picker" | "shape" = "settings";
  private _haReady = false;
  private _pickerReady = false;
  private _widthMode: "auto" | "fit" | "custom" = "auto";
  private _customWidth = 1200;
  private _dashWidth = 0;
  private _measured = 0;
  private _fxMenu = false;
  private _fxOpen?: string;
  private _dragFx?: number;
  private _origJson?: string;
  private _dragRow?: number;
  private _timer?: number;
  private _registered = false;

  set hass(h: Hass | undefined) {
    this._hass = h;
    this.requestUpdate("hass");
  }
  get hass() {
    return this._hass;
  }

  setConfig(config: LayerCardConfig): void {
    this._config = { ...config, layers: [...(config.layers ?? [])] };
    if (this._origJson === undefined) this._origJson = JSON.stringify(config);
    if (this._selected >= this._config.layers.length) this._selected = this._config.layers.length - 1;
    // A change made outside this form (YAML mode, another editor) becomes an undo step too.
    const json = JSON.stringify(this._config);
    if (this._savedJson !== undefined && json !== this._savedJson) this._pushUndo(this._savedJson);
    this._savedJson = json;
    this._publish();
  }

  // ---------- render throttling while dragging ----------

  private _live = false;
  private _lastRender = 0;
  private _trail?: number;

  protected shouldUpdate(): boolean {
    const now = performance.now();
    if (this._live && now - this._lastRender < 150) {
      if (!this._trail)
        this._trail = window.setTimeout(() => {
          this._trail = undefined;
          this.requestUpdate();
        }, 160);
      return false;
    }
    this._lastRender = now;
    return true;
  }

  // ---------- undo and redo ----------

  private _undo: string[] = [];
  private _redo: string[] = [];
  /** The config as Home Assistant last received it; an undo step is recorded against it. */
  private _savedJson?: string;

  private _pushUndo(json: string): void {
    this._undo.push(json);
    if (this._undo.length > 100) this._undo.shift();
    this._redo = [];
  }

  /** Sends a finished change to Home Assistant and records the state before it as one undo step. */
  private _fireChanged(config: LayerCardConfig): void {
    const json = JSON.stringify(config);
    if (this._savedJson !== undefined && json !== this._savedJson) this._pushUndo(this._savedJson);
    this._savedJson = json;
    this._send(config);
    this.requestUpdate();
  }

  /** The workspace hands changes to the launcher, which is the editor Home Assistant listens to. */
  private _send(config: LayerCardConfig): void {
    if (this.workspace) bus().dispatchEvent(new CustomEvent("config", { detail: config }));
    else fire(this, "config-changed", { config });
  }

  private _onBusConfig = (e: Event): void => {
    const config = (e as CustomEvent<LayerCardConfig>).detail;
    this._config = config;
    this._savedJson = JSON.stringify(config);
    this._publish();
    fire(this, "config-changed", { config });
  };

  /** The workspace follows changes made outside it, such as in YAML mode. */
  private _onBusState = (): void => {
    const j = bus().configJson;
    if (j && j !== JSON.stringify(this._config)) {
      try {
        this.setConfig(JSON.parse(j));
      } catch {
        /* ignore */
      }
    }
  };

  private _onBusUndo = (): void => this.undo();
  private _onBusRedo = (): void => this.redo();

  private _restore(json: string): void {
    const config = JSON.parse(json) as LayerCardConfig;
    this._config = config;
    this._savedJson = json;
    if (this._selected >= config.layers.length) this._selected = config.layers.length - 1;
    this._publish();
    this._send(config);
    this.requestUpdate();
  }

  undo(): void {
    const prev = this._undo.pop();
    if (prev === undefined || !this._config) return;
    this._redo.push(JSON.stringify(this._config));
    this._restore(prev);
  }

  redo(): void {
    const next = this._redo.pop();
    if (next === undefined || !this._config) return;
    this._undo.push(JSON.stringify(this._config));
    this._restore(next);
  }

  private _onKey = (e: KeyboardEvent): void => {
    if ((e.key === "Delete" || e.key === "Backspace") && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const t = e.composedPath()[0] as HTMLElement | undefined;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.closest?.(".cm-editor"))) return;
      if (this._selected < 0 && !this._multi.length) return;
      e.preventDefault();
      e.stopPropagation();
      this._delete(this._selected);
      return;
    }
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = e.key.toLowerCase();
    if (!["z", "y", "c", "v", "d"].includes(k)) return;
    const t = e.composedPath()[0] as HTMLElement | undefined;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.closest?.(".cm-editor"))) return;
    // Copy and paste only when nothing else on the page has a text selection to copy.
    if ((k === "c" || k === "v") && (window.getSelection()?.toString() ?? "") !== "") return;
    e.preventDefault();
    e.stopPropagation();
    if (k === "c") this._copyLayers();
    else if (k === "v") this._pasteLayers();
    else if (k === "d") this._selected >= 0 && this._duplicate(this._selected);
    else if (k === "y" || e.shiftKey) this.redo();
    else this.undo();
  };

  connectedCallback(): void {
    super.connectedCallback();
    this._loadHaEditors();
    const b = bus();
    if (!this.workspace) {
      if (!this._registered) {
        b.active++;
        this._registered = true;
      }
      b.widthMode = this._widthMode;
      b.customWidth = this._customWidth;
      b.addEventListener("config", this._onBusConfig);
      this._detectDashWidth();
      this._timer = window.setInterval(() => this._detectDashWidth(), 2000);
      this._publish();
      return;
    }
    b.selected = this._selected;
    b.addEventListener("patch", this._onBusPatch);
    b.addEventListener("select", this._onBusSelect);
    b.addEventListener("multi", this._onBusMulti);
    b.addEventListener("measured", this._onBusMeasured);
    b.addEventListener("state", this._onBusState);
    b.addEventListener("undo", this._onBusUndo);
    b.addEventListener("redo", this._onBusRedo);
    window.addEventListener("keydown", this._onKey, true);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    const b = bus();
    if (this._registered) {
      b.active = Math.max(0, b.active - 1);
      this._registered = false;
    }
    b.removeEventListener("config", this._onBusConfig);
    b.removeEventListener("state", this._onBusState);
    b.removeEventListener("undo", this._onBusUndo);
    b.removeEventListener("redo", this._onBusRedo);
    b.removeEventListener("patch", this._onBusPatch);
    b.removeEventListener("select", this._onBusSelect);
    b.removeEventListener("multi", this._onBusMulti);
    b.removeEventListener("measured", this._onBusMeasured);
    if (this._timer) window.clearInterval(this._timer);
    window.removeEventListener("keydown", this._onKey, true);
    emit("state");
  }

  /** Tells the preview card what the editor holds now, so it shows the handles. */
  private _publish(): void {
    const b = bus();
    if (this._config) b.configJson = JSON.stringify(this._config);
    if (this._origJson) b.origJson = this._origJson;
    emit("state");
  }

  private _onBusPatch = (e: Event): void => {
    const d = (e as CustomEvent<PatchDetail>).detail;
    if (!this._config || !this._layers[d.index]) return;
    // While a drag is running the form only needs to catch up a few times a second.
    this._live = !d.commit;
    const changes = [{ index: d.index, patch: d.patch }, ...(d.more ?? [])].filter((c) => Object.keys(c.patch).length && this._layers[c.index]);
    if (changes.length) {
      const layers = [...this._layers];
      for (const c of changes) layers[c.index] = clean({ ...layers[c.index], ...c.patch });
      this._setLayers(layers, d.commit);
    } else if (d.commit) this._fireChanged(this._config);
  };

  private _onBusSelect = (e: Event): void => {
    const i = (e as CustomEvent<number>).detail;
    if (i !== this._selected) {
      this._selected = i;
      if (this._panel === "picker") this._panel = "settings";
    }
  };

  // ---------- copy, paste and saved styles ----------

  private _selection(): number[] {
    return this._multi.length ? this._multi : this._selected >= 0 ? [this._selected] : [];
  }

  /** Copies the selected layers; they can be pasted into this or any other Layer Card in this browser. */
  private _copyLayers(): void {
    const layers = this._selection().map((i) => this._layers[i]).filter(Boolean);
    if (!layers.length) return;
    const text = JSON.stringify({ layerCard: 1, layers });
    try {
      localStorage.setItem("layer-card-clipboard", text);
    } catch {
      /* private mode */
    }
    navigator.clipboard?.writeText(text).catch(() => undefined);
    this._note = `Copied ${layers.length} layer${layers.length > 1 ? "s" : ""}`;
  }

  private _pasteLayers(): void {
    let data: { layers?: LayerConfig[] } | undefined;
    try {
      data = JSON.parse(localStorage.getItem("layer-card-clipboard") ?? "null");
    } catch {
      data = undefined;
    }
    const add = (data?.layers ?? []).filter((l) => l && ((l.card && l.card.type) || l.shape));
    if (!add.length) {
      this._note = "Nothing to paste yet: copy a layer first";
      return;
    }
    const names = new Set(this._layers.map((l) => l.name));
    const copies = add.map((l) => {
      const c = JSON.parse(JSON.stringify(l)) as LayerConfig;
      if (c.name && names.has(c.name)) c.name = `${c.name} copy`;
      return c;
    });
    const layers = [...this._layers, ...copies];
    this._setLayers(layers);
    const first = this._layers.length - copies.length;
    this._setMulti(copies.length > 1 ? copies.map((_, k) => first + k) : []);
    this._select(layers.length - 1);
    this._note = `Pasted ${copies.length} layer${copies.length > 1 ? "s" : ""}`;
  }

  private static STYLE_KEYS = ["opacity", "background", "background_gradient", "background_image", "color", "tint", "effects", "shadow", "blur", "backdrop_blur",
    "blend_mode", "radius", "mask", "transition", "animation"] as const;

  private _styleOf(l: LayerConfig): Partial<LayerConfig> {
    const out: Record<string, unknown> = {};
    for (const k of LayerCardEditor.STYLE_KEYS) if (l[k] !== undefined) out[k] = JSON.parse(JSON.stringify(l[k]));
    return out as Partial<LayerConfig>;
  }

  /** Replaces the look of every selected layer with a style; position, size and card stay. */
  private _applyStyle(style: Partial<LayerConfig>): void {
    const sel = this._selection();
    const layers = this._layers.map((l, i) => {
      if (!sel.includes(i)) return l;
      const next: Record<string, unknown> = { ...l };
      for (const k of LayerCardEditor.STYLE_KEYS) delete next[k];
      return clean({ ...(next as unknown as LayerConfig), ...JSON.parse(JSON.stringify(style)) });
    });
    this._setLayers(layers);
  }

  private _savedStyles(): Record<string, Partial<LayerConfig>> {
    try {
      return JSON.parse(localStorage.getItem("layer-card-styles") ?? "{}");
    } catch {
      return {};
    }
  }

  private _saveStyles(styles: Record<string, Partial<LayerConfig>>): void {
    try {
      localStorage.setItem("layer-card-styles", JSON.stringify(styles));
    } catch {
      /* private mode */
    }
    this.requestUpdate();
  }

  private _renderStyles(i: number, l: LayerConfig): TemplateResult {
    const styles = this._savedStyles();
    const names = Object.keys(styles).sort();
    return html`<details class="section styles">
      <summary>Styles <span class="muted">copy the look between layers</span></summary>
      <div class="arrange-row">
        <button title="Copy this layer's look" @click=${() => {
          this._styleClip = this._styleOf(l);
          this._note = "Style copied";
        }}>Copy style</button>
        <button ?disabled=${!this._styleClip} title="Give the selected layers the copied look" @click=${() => this._styleClip && this._applyStyle(this._styleClip)}>Paste style</button>
      </div>
      <div class="arrange-row">
        <input type="text" class="style-name" placeholder="Name, e.g. Glass panel" />
        <button @click=${(e: Event) => {
          const input = (e.target as HTMLElement).parentElement?.querySelector(".style-name") as HTMLInputElement | null;
          const name = input?.value.trim();
          if (!name) return;
          this._saveStyles({ ...styles, [name]: this._styleOf(l) });
          if (input) input.value = "";
          this._note = `Saved style "${name}"`;
        }}>Save style</button>
      </div>
      ${names.length
        ? html`<div class="saved-styles">
            ${names.map(
              (n) => html`<span class="chip">
                <button class="chip-apply" title="Apply to the selected layers" @click=${() => this._applyStyle(styles[n])}>${n}</button>
                <button class="chip-x" title="Forget this style" @click=${() => {
                  const next = { ...styles };
                  delete next[n];
                  this._saveStyles(next);
                }}>✕</button>
              </span>`,
            )}
          </div>`
        : html`<div class="muted">Saved styles are kept in this browser and work in every Layer Card.</div>`}
    </details>`;
  }

  /** Grid and rulers are editor preferences, kept in this browser rather than in the card's config. */
  private _setView(v: { grid?: number; rulers?: boolean }): void {
    const b = bus();
    if (v.grid !== undefined) b.grid = v.grid;
    if (v.rulers !== undefined) b.rulers = v.rulers;
    try {
      localStorage.setItem("layer-card-view", JSON.stringify({ grid: b.grid, rulers: b.rulers }));
    } catch {
      /* private mode */
    }
    emit("state");
    this.requestUpdate();
  }

  private _onBusMulti = (e: Event): void => {
    this._multi = (e as CustomEvent<number[]>).detail ?? [];
  };

  private _setMulti(m: number[]): void {
    const next = m.length > 1 ? [...new Set(m)].sort((a, b) => a - b) : [];
    this._multi = next;
    bus().multi = next;
    emit("multi", next);
  }

  /** Lines the selected layers up, or spreads them out evenly, keeping each value in its own unit. */
  private _arrange(how: AlignMode | "dist-x" | "dist-y"): void {
    const b = bus();
    const idx = this._multi.filter((i) => this._layers[i] && !this._layers[i].locked && b.rects[i]?.width);
    if (idx.length < 2) return;
    const rects = idx.map((i) => b.rects[i]);
    const out = how === "dist-x" ? distributeRects(rects, "x") : how === "dist-y" ? distributeRects(rects, "y") : alignRects(rects, how);
    const layers = [...this._layers];
    idx.forEach((i, k) => {
      const l = layers[i];
      const patch: Partial<LayerConfig> = {};
      if (out[k].left !== rects[k].left && !isBinding(l.x)) patch.x = fromPx(out[k].left, b.canvas.width, l.x as LayerConfig["x"] & (string | number));
      if (out[k].top !== rects[k].top && !isBinding(l.y)) patch.y = fromPx(out[k].top, b.canvas.height, l.y as LayerConfig["y"] & (string | number));
      layers[i] = { ...l, ...patch };
    });
    this._setLayers(layers);
  }

  private _group(): void {
    const used = new Set(this._layers.map((l) => l.group).filter(Boolean));
    let n = 1;
    while (used.has(`Group ${n}`)) n++;
    const name = `Group ${n}`;
    this._setLayers(this._layers.map((l, i) => (this._multi.includes(i) ? { ...l, group: name } : l)));
  }

  private _ungroup(): void {
    const sel = this._multi.length ? this._multi : [this._selected];
    const groups = new Set(sel.map((i) => this._layers[i]?.group).filter(Boolean));
    this._setLayers(this._layers.map((l) => (l.group && groups.has(l.group) ? clean({ ...l, group: undefined }) : l)));
  }

  private _renderArrange(): TemplateResult {
    const m = this._multi;
    const anyGroup = (m.length ? m : [this._selected]).some((i) => this._layers[i]?.group);
    if (m.length < 2 && !anyGroup) return html``;
    const btn = (how: AlignMode | "dist-x" | "dist-y", icon: string, title: string, need = 2) =>
      html`<button title=${title} ?disabled=${m.length < need} @click=${() => this._arrange(how)}>${icon}</button>`;
    return html`<div class="arrange">
      ${m.length >= 2 ? html`<div class="muted">${m.length} layers selected</div>` : nothing}
      <div class="arrange-row">
        ${btn("left", "⇤", "Align left edges")}${btn("hcenter", "↔", "Align centres across")}${btn("right", "⇥", "Align right edges")}
        ${btn("top", "⤒", "Align top edges")}${btn("vcenter", "↕", "Align middles")}${btn("bottom", "⤓", "Align bottom edges")}
        ${btn("dist-x", "⋯", "Spread out evenly across", 3)}${btn("dist-y", "⋮", "Spread out evenly down", 3)}
      </div>
      <div class="arrange-row">
        ${m.length >= 2 ? html`<button @click=${() => this._group()}>Group</button>` : nothing}
        ${anyGroup ? html`<button @click=${() => this._ungroup()}>Ungroup</button>` : nothing}
      </div>
    </div>`;
  }

  private _onBusMeasured = (): void => {
    this._measured++;
  };

  private _select(i: number): void {
    this._selected = i;
    bus().selected = i;
    emit("select", i);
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
    this._publish();
    if (fireEvent) this._fireChanged(config);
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

  /**
   * Finds this card on the dashboard behind the edit dialog and reads its width, so the preview can lay
   * the layers out at the same size. Prefers the card whose config matches the one being edited.
   */
  private _detectDashWidth(): void {
    // Dashboard cards register themselves on the bus, so there is no need to search the page.
    const found: { json: string; w: number }[] = [];
    for (const el of bus().cards) {
      const w = el.isConnected ? el.getBoundingClientRect().width : 0;
      if (w > 0) found.push({ json: el.configJson, w });
    }
    const match = found.find((f) => f.json === this._origJson) ?? (found.length === 1 ? found[0] : undefined);
    const w = Math.round(match?.w ?? 0);
    if (w !== this._dashWidth) {
      this._dashWidth = w;
      bus().dashWidth = w;
      emit("state");
    }
  }

  // ---------- layer list actions ----------

  private _addLayer(): void {
    if (this._multi.length) this._setMulti([]);
    const layers = [
      ...this._layers,
      { name: `Layer ${this._layers.length + 1}`, card: { type: "markdown", content: "New layer" }, x: 10, y: 10, width: 40, height: "auto" } as LayerConfig,
    ];
    this._setLayers(layers);
    this._select(layers.length - 1);
    this._panel = "picker";
  }

  private _addShape(type: ShapeConfig["type"], gradient = false): void {
    if (this._multi.length) this._setMulti([]);
    const shape: ShapeConfig = gradient
      ? { type: "rectangle", gradient: { type: "linear", angle: 180, colors: ["#03a9f4", "rgba(3,169,244,0)"] } }
      : type === "line"
        ? { type, stroke: "#ffffff", stroke_width: 3 }
        : { type, fill: "#03a9f4" };
    const full = gradient || type === "rectangle";
    const layers = [
      ...this._layers,
      {
        name: gradient ? "Gradient" : SHAPES[type],
        shape,
        x: full ? 0 : 35,
        y: full ? 0 : 30,
        width: full ? 100 : 30,
        height: type === "line" ? 4 : full ? 100 : 40,
        interactive: false,
      } as LayerConfig,
    ];
    this._setLayers(layers);
    this._select(layers.length - 1);
    this._panel = "shape";
  }

  /** Gradient controls: type (optional), angle, and colour stops. */
  private _gradientEditor(g: GradientConfig, set: (g: GradientConfig) => void, withType = true): TemplateResult {
    const colors = g.colors ?? [];
    return html`${withType
        ? html`<label>Gradient type <select @change=${(e: Event) => set({ ...g, type: (e.target as HTMLSelectElement).value as GradientConfig["type"] })}>
            ${[["linear", "Linear"], ["radial", "Radial"], ["conic", "Angle"]].map(([v, t]) => html`<option value=${v} ?selected=${(g.type ?? "linear") === v}>${t}</option>`)}
          </select></label>`
        : nothing}
      ${g.type !== "radial" ? this._range("Angle", Number(g.angle ?? 180), 0, 360, 1, "°", (n) => set({ ...g, angle: n })) : nothing}
      ${colors.map(
        (c, k) => html`<div class="with-link">
          ${this._colorField(`Colour ${k + 1}`, c, (v) => set({ ...g, colors: colors.map((x, j) => (j === k ? v ?? "transparent" : x)) }))}
          ${colors.length > 2
            ? html`<button class="link-btn" title="Remove this colour" @click=${() => set({ ...g, colors: colors.filter((_, j) => j !== k) })}>✕</button>`
            : nothing}
        </div>`,
      )}
      <button @click=${() => set({ ...g, colors: [...colors, colors[colors.length - 1] ?? "#ffffff"] })}>+ Colour stop</button>`;
  }

  private _renderShapeEditor(i: number, l: LayerConfig): TemplateResult {
    const sh = l.shape!;
    const set = (patch: Partial<ShapeConfig>) => {
      const next: Record<string, unknown> = { ...sh, ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];
      this._patchLayer(i, { shape: next as unknown as ShapeConfig });
    };
    const g = sh.gradient;
    const mode = g ? g.type ?? "linear" : "solid";
    const colors = g?.colors ?? [];
    return html`<div class="section">
      <div class="grid2">
        <label>Shape
          <select @change=${(e: Event) => set({ type: (e.target as HTMLSelectElement).value as ShapeConfig["type"] })}>
            ${(Object.keys(SHAPES) as ShapeConfig["type"][]).map((t) => html`<option value=${t} ?selected=${sh.type === t}>${SHAPES[t]}</option>`)}
          </select>
        </label>
        <label>Fill
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            if (v === "solid") set({ gradient: undefined, fill: sh.fill ?? colors[0] ?? "#03a9f4" });
            else set({ gradient: { type: v as "linear", angle: g?.angle ?? 180, colors: colors.length >= 2 ? colors : [sh.fill ?? "#03a9f4", "rgba(0,0,0,0)"] } });
          }}>
            ${[["solid", "Solid colour"], ["linear", "Linear gradient"], ["radial", "Radial gradient"], ["conic", "Angle gradient"]].map(
              ([v, t]) => html`<option value=${v} ?selected=${mode === v}>${t}</option>`,
            )}
          </select>
        </label>
      </div>
      ${g
        ? this._gradientEditor(g, (gradient) => set({ gradient }), false)
        : sh.type === "line"
          ? nothing
          : this._colorField("Fill colour", sh.fill, (v) => set({ fill: v }))}
      ${this._colorField(sh.type === "line" ? "Line colour" : "Outline colour", sh.stroke, (v) => set({ stroke: v }))}
      ${this._range(sh.type === "line" ? "Thickness" : "Outline width", Number(sh.stroke_width ?? (sh.type === "line" ? 2 : 0)), 0, 40, 1, "px", (n) => set({ stroke_width: n || undefined }))}
      ${sh.type === "rectangle" ? this._range("Corner radius", Number(sh.radius ?? 0), 0, 200, 1, "px", (n) => set({ radius: n || undefined })) : nothing}
      ${sh.type === "polygon" || sh.type === "star"
        ? this._range(sh.type === "star" ? "Points" : "Sides", Number(sh.sides ?? (sh.type === "star" ? 5 : 6)), 3, 24, 1, "", (n) => set({ sides: n }))
        : nothing}
    </div>`;
  }

  /** Lock scale keeps the card's current size as its base size, so turning it on changes nothing until you resize. */
  private _toggleLockScale(i: number): void {
    const l = this._layers[i];
    if (!l) return;
    if (l.lock_scale) {
      this._patchLayer(i, { lock_scale: undefined });
      return;
    }
    const r = bus().rects[i];
    if (!r || !r.width || !r.height) {
      this._note = "Show the layer first, so its size can be measured";
      return;
    }
    const patch: Partial<LayerConfig> = { lock_scale: { width: Math.round(r.width), height: Math.round(r.height) } };
    if (l.height === undefined || l.height === "auto") patch.height = `${Math.round(r.height)}px`;
    this._patchLayer(i, patch);
  }

  private _duplicate(i: number): void {
    if (this._multi.length) this._setMulti([]);
    const copy = JSON.parse(JSON.stringify(this._layers[i])) as LayerConfig;
    copy.name = `${copy.name ?? "Layer"} copy`;
    const layers = [...this._layers];
    layers.splice(i + 1, 0, copy);
    this._setLayers(layers);
    this._select(i + 1);
  }

  private _delete(i: number): void {
    const gone = this._multi.length ? this._multi : [i];
    if (this._multi.length) this._setMulti([]);
    const layers = this._layers.filter((_, j) => !gone.includes(j));
    this._setLayers(layers);
    this._select(Math.min(i, layers.length - 1));
  }

  private _move(from: number, to: number): void {
    if (this._multi.length) this._setMulti([]);
    if (to < 0 || to >= this._layers.length || from === to) return;
    this._setLayers(moveItem(this._layers, from, to));
    this._select(to);
  }

  // ---------- render ----------

  protected render() {
    if (!this._config) return nothing;
    if (!this.workspace) {
      const d = this._config.design;
      const n = this._config.layers.length;
      return html`<div class="launcher">
        <button class="edit-btn" @click=${() => openExpanded(this.hass, this.renderRoot, this.lovelace)}>Edit</button>
        <div class="muted">${n} layer${n === 1 ? "" : "s"}${d ? html` · canvas ${d.width} × ${d.height} px` : " · fluid canvas"}</div>
      </div>`;
    }
    return html`
      <div class="editor">
        ${this._renderCardSettings()}
        ${this._config.design ? nothing : this._renderWidthControl()}
        <div class="view-aids">
          <label class="inline">Grid
            <select @change=${(e: Event) => this._setView({ grid: Number((e.target as HTMLSelectElement).value) })}>
              ${[0, 5, 10, 20, 25, 50].map((g) => html`<option value=${g} ?selected=${bus().grid === g}>${g ? `${g} px` : "Off"}</option>`)}
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${bus().rulers}
            @change=${(e: Event) => this._setView({ rulers: (e.target as HTMLInputElement).checked })} /> Rulers</label>
          <span class="muted">Layers snap to the grid while it shows. Hold Ctrl to turn snapping off.</span>
        </div>
        <div class="hint">
          Drag layers on the canvas: drag to move, corners resize (Shift keeps the shape), the round handle rotates
          (Shift snaps to 15°), Alt resizes from the centre, Ctrl turns snapping off, Delete removes the layer, arrow keys nudge.
        </div>
        <div class="panels">
          ${this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
      </div>
    `;
  }

  private _renderWidthControl(): TemplateResult {
    const label =
      this._widthMode === "auto"
        ? this._dashWidth
          ? `Laid out at the dashboard's ${this._dashWidth}px and scaled to fit`
          : "Card not found on the dashboard, so the preview's own width is used"
        : this._widthMode === "fit"
          ? "Laid out at the preview's own width"
          : `Laid out at ${this._customWidth}px and scaled to fit`;
    const setMode = (m: typeof this._widthMode) => {
      this._widthMode = m;
      bus().widthMode = m;
      this._detectDashWidth();
      emit("state");
    };
    return html`<div class="row width-row">
      <label class="inline">Preview width
        <select .value=${this._widthMode} @change=${(e: Event) => setMode((e.target as HTMLSelectElement).value as typeof this._widthMode)}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Preview width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${this._widthMode === "custom"
        ? html`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${(e: Event) => {
              this._customWidth = Number((e.target as HTMLInputElement).value) || 1200;
              bus().customWidth = this._customWidth;
              emit("state");
            }} /><span class="muted">px</span>`
        : nothing}
      <span class="muted">${label}</span>
    </div>`;
  }

  /** Canvas: fluid (fills the width, layers in %) or a fixed design size scaled as one piece. */
  private _renderCanvasSettings(): TemplateResult {
    const c = this._config!;
    const d = c.design;
    const mode = !d ? "fluid" : d.preset && PRESETS.some((p) => p.id === d.preset) ? d.preset : "custom";
    const orientation = d?.orientation ?? (d && d.width >= d.height ? "landscape" : "portrait");
    const setMode = (m: string) => {
      if (m === "fluid") return this._patchCard({ design: undefined, fit: undefined });
      if (m === "custom") return this._patchCard({ design: { preset: "custom", width: d?.width ?? 1280, height: d?.height ?? 800 } });
      const p = PRESETS.find((x) => x.id === m)!;
      this._patchCard({ design: { preset: p.id, orientation: p.orientation, ...presetSize(p, p.orientation) }, aspect_ratio: undefined, height: undefined });
    };
    const setOrientation = (o: "portrait" | "landscape") => {
      if (!d) return;
      const p = PRESETS.find((x) => x.id === d.preset);
      const size = p ? presetSize(p, o) : { width: o === "portrait" ? Math.min(d.width, d.height) : Math.max(d.width, d.height), height: o === "portrait" ? Math.max(d.width, d.height) : Math.min(d.width, d.height) };
      this._patchCard({ design: { ...d, orientation: o, ...size } });
    };
    return html`
      <label>Canvas
        <select @change=${(e: Event) => setMode((e.target as HTMLSelectElement).value)}>
          <option value="fluid" ?selected=${mode === "fluid"}>Fluid (fills the width)</option>
          ${PRESETS.map((p) => html`<option value=${p.id} ?selected=${mode === p.id}>${p.label}</option>`)}
          <option value="custom" ?selected=${mode === "custom"}>Custom size</option>
        </select>
      </label>
      ${!d
        ? html`<label>Shape
              <input type="text" placeholder="16:9" .value=${String(c.aspect_ratio ?? "")}
                @change=${(e: Event) => this._patchCard({ aspect_ratio: (e.target as HTMLInputElement).value || undefined })} />
            </label>
            <label>Fixed height
              <input type="text" placeholder="e.g. 320px" .value=${String(c.height ?? "")}
                @change=${(e: Event) => this._patchCard({ height: (e.target as HTMLInputElement).value || undefined })} />
            </label>`
        : html`${mode === "custom"
              ? html`<label>Width (px)
                    <input type="number" min="100" .value=${String(d.width)}
                      @change=${(e: Event) => this._patchCard({ design: { ...d, width: Number((e.target as HTMLInputElement).value) || d.width } })} />
                  </label>
                  <label>Height (px)
                    <input type="number" min="100" .value=${String(d.height)}
                      @change=${(e: Event) => this._patchCard({ design: { ...d, height: Number((e.target as HTMLInputElement).value) || d.height } })} />
                  </label>`
              : nothing}
            <label>Orientation
              <select @change=${(e: Event) => setOrientation((e.target as HTMLSelectElement).value as "portrait" | "landscape")}>
                <option value="landscape" ?selected=${orientation === "landscape"}>Landscape</option>
                <option value="portrait" ?selected=${orientation === "portrait"}>Portrait</option>
              </select>
            </label>
            <label>Fit
              <select @change=${(e: Event) => this._patchCard({ fit: (e.target as HTMLSelectElement).value === "screen" ? "screen" : undefined })}>
                <option value="width" ?selected=${c.fit !== "screen"}>Fill the card's width</option>
                <option value="screen" ?selected=${c.fit === "screen"}>Fit the screen (no scrolling)</option>
              </select>
            </label>
            <div class="muted design-size">Designed at ${d.width} × ${d.height} px, scaled as one piece.</div>`}
    `;
  }

  private _renderCardSettings(): TemplateResult {
    const c = this._config!;
    const bg = c.background ?? "default";
    const bgMode = bg === "default" || bg === "transparent" ? bg : "custom";
    return html`
      <div class="row card-settings">
        ${this._renderCanvasSettings()}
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
              class="layer-row ${i === sel ? "selected" : ""} ${this._multi.includes(i) && i !== sel ? "multi" : ""}"
              @dragover=${(e: DragEvent) => e.preventDefault()}
              @drop=${(e: DragEvent) => {
                e.preventDefault();
                if (this._dragRow !== undefined) this._move(this._dragRow, i);
                this._dragRow = undefined;
              }}
              @click=${(e: MouseEvent) => {
                if (e.shiftKey || e.ctrlKey || e.metaKey) {
                  const cur = this._multi.length ? this._multi : sel >= 0 ? [sel] : [];
                  const next = cur.includes(i) ? cur.filter((j) => j !== i) : [...cur, i];
                  this._setMulti(next);
                  this._select(next.includes(i) ? i : (next[next.length - 1] ?? -1));
                } else {
                  this._setMulti(l.group && !e.altKey ? this._layers.flatMap((x, j) => (x.group === l.group ? [j] : [])) : []);
                  this._select(i);
                }
                if (this._panel === "picker") this._panel = "settings";
              }}
            >
              <span class="grip" title="Drag to reorder" draggable="true" @dragstart=${() => (this._dragRow = i)}>⋮⋮</span>
              ${this._thumb(i, l)}
              <span class="name ${l.hidden ? "dim" : ""}">${l.name ?? l.card?.type ?? l.shape?.type}</span>
              ${l.group ? html`<span class="group-tag" title="Group">${l.group}</span>` : nothing}
              <button class="icon ${l.hidden ? "off" : ""}" title=${l.hidden ? "Show" : "Hide"}
                @click=${(e: Event) => { e.stopPropagation(); this._patchLayer(i, { hidden: l.hidden ? undefined : true }); }}>
                ${l.hidden ? "◌" : "◉"}
              </button>
              <button class="icon ${l.locked ? "on" : ""}" title=${l.locked ? "Unlock" : "Lock"}
                @click=${(e: Event) => { e.stopPropagation(); this._patchLayer(i, { locked: l.locked ? undefined : true }); }}>
                ${l.locked ? "🔒" : "🔓"}
              </button>
              <button class="icon ${l.lock_scale ? "on" : ""}" title=${l.lock_scale ? "Lock scale is on: resizing zooms the card. Click to turn off" : "Lock scale: resizing zooms the card like a picture"}
                @click=${(e: Event) => { e.stopPropagation(); this._toggleLockScale(i); }}>
                ${l.lock_scale ? "⤡" : "↔"}
              </button>
            </div>`;
          })}
          ${n === 0 ? html`<div class="muted empty">No layers yet</div>` : nothing}
        </div>
        <div class="actions">
          <button @click=${() => (this._addMenu = !this._addMenu)}>+ Add</button>
          <button ?disabled=${sel < 0} @click=${() => this._duplicate(sel)}>Duplicate</button>
          <button ?disabled=${sel < 0 || sel >= n - 1} @click=${() => this._move(sel, sel + 1)} title="Bring forward">↑</button>
          <button ?disabled=${sel <= 0} @click=${() => this._move(sel, sel - 1)} title="Send backward">↓</button>
          <button class="danger" ?disabled=${sel < 0} @click=${() => this._delete(sel)}>Delete</button>
        </div>
        ${this._addMenu
          ? html`<div class="fx-menu add-menu">
              <button @click=${() => { this._addMenu = false; this._addLayer(); }}>🃏 Card</button>
              ${(Object.keys(SHAPES) as ShapeConfig["type"][]).map(
                (t) => html`<button @click=${() => { this._addMenu = false; this._addShape(t); }}>${SHAPES[t]}</button>`,
              )}
              <button @click=${() => { this._addMenu = false; this._addShape("rectangle", true); }}>Gradient</button>
            </div>`
          : nothing}
        <div class="actions">
          <button ?disabled=${sel < 0} title="Copy the selected layers (Ctrl+C)" @click=${() => this._copyLayers()}>Copy</button>
          <button title="Paste copied layers on top (Ctrl+V)" @click=${() => this._pasteLayers()}>Paste</button>
          ${this._note ? html`<span class="muted note">${this._note}</span>` : nothing}
        </div>
        ${this._renderArrange()}
        <div class="muted small-hint">Shift or Ctrl click to select several layers.</div>
      </div>
    `;
  }

  /** A tiny map of the canvas showing where the layer sits, its shape, colour and angle. */
  private _thumb(i: number, l: LayerConfig): TemplateResult {
    const b = bus();
    const r = b.rects[i];
    const W = b.canvas.width;
    const H = b.canvas.height;
    if (!r || !W || !H) return html`<span class="thumb"></span>`;
    const tw = 40;
    const th = Math.max(14, Math.min(30, Math.round((tw * H) / W)));
    const bg = typeof l.background === "string" && l.background !== "default"
      ? l.background === "transparent" || l.background === "none"
        ? "transparent"
        : l.background
      : "var(--card-background-color, #fff)";
    const rot = typeof l.rotation === "number" ? l.rotation : 0;
    const op = typeof l.opacity === "number" ? Math.max(0.25, l.opacity) : 1;
    const style = `left:${(r.left / W) * 100}%;top:${(r.top / H) * 100}%;width:${Math.max(4, (r.width / W) * 100)}%;height:${Math.max(6, (r.height / H) * 100)}%;background:${bg};transform:rotate(${rot}deg);opacity:${op}`;
    return html`<span class="thumb" style="width:${tw}px;height:${th}px"><span class="thumb-layer" style=${style}></span></span>`;
  }

  private _renderLayerPanel(): TemplateResult {
    const i = this._selected;
    const l = this._layers[i];
    if (!l) return html`<div class="panel settings"><div class="muted">Select a layer on the canvas or in the list.</div></div>`;
    return html`
      <div class="panel settings">
        ${l.shape
          ? html`<div class="tabs">
                <button class=${this._panel !== "shape" ? "active" : ""} @click=${() => (this._panel = "settings")}>Layer</button>
                <button class=${this._panel === "shape" ? "active" : ""} @click=${() => (this._panel = "shape")}>Shape</button>
              </div>
              ${this._panel === "shape" ? this._renderShapeEditor(i, l) : this._renderSettings(i, l)}`
          : html`<div class="tabs">
                <button class=${this._panel === "settings" || this._panel === "shape" ? "active" : ""} @click=${() => (this._panel = "settings")}>Layer</button>
                <button class=${this._panel === "card" ? "active" : ""} @click=${() => (this._panel = "card")}>Card</button>
                <button class=${this._panel === "picker" ? "active" : ""} @click=${() => (this._panel = "picker")}>Change card</button>
              </div>
              ${this._panel === "card" ? this._renderCardEditor(i, l) : this._panel === "picker" ? this._renderPicker(i) : this._renderSettings(i, l)}`}
      </div>
    `;
  }

  private _lengthField(i: number, l: LayerConfig, key: "x" | "y" | "width" | "height", label: string): TemplateResult {
    const raw = l[key];
    if (isBinding(raw)) return this._bindingEditor(i, key, label, raw);
    const v = raw;
    const allowAuto = key === "height";
    const unit = unitOf(v, key === "height" ? "auto" : "%");
    const b = bus();
    const basis = key === "x" || key === "width" ? b.canvas.width : b.canvas.height;
    const r = b.rects[i];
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
          <option value="%" ?selected=${unit === "%"}>%</option>
          <option value="px" ?selected=${unit === "px"}>px</option>
          ${allowAuto ? html`<option value="auto" ?selected=${unit === "auto"}>auto</option>` : nothing}
        </select>
      </span>
      ${this._linkBtn(i, key)}
    </label>`;
  }

  private _renderMotion(i: number, l: LayerConfig): TemplateResult {
    const a = l.animation;
    return html`<div class="section">
      <div class="grid2">
        <label>Animation
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            this._patchLayer(i, { animation: v === "none" ? undefined : ({ type: v } as LayerConfig["animation"]) });
          }}>
            <option value="none" ?selected=${!a}>None</option>
            ${Object.entries(ANIMATIONS).map(([k, d]) => html`<option value=${k} ?selected=${a?.type === k}>${d.label}</option>`)}
          </select>
        </label>
        <label>Smooth changes
          <span class="pair"><input type="number" min="0" step="50" .value=${l.transition ? String(l.transition) : ""} placeholder="off"
            @change=${(e: Event) => {
              const v = Number((e.target as HTMLInputElement).value);
              this._patchLayer(i, { transition: v > 0 ? v : undefined });
            }} /><span class="muted">ms</span></span>
        </label>
      </div>
      ${a && ANIMATIONS[a.type]
        ? this._range("Loop length", Number(a.duration ?? ANIMATIONS[a.type].duration), 0.1, 10, 0.1, "s", (n) =>
            this._patchLayer(i, { animation: { ...a, duration: n } }))
        : nothing}
      <div class="muted">Tip: add the animation in a conditional override to run it only while, say, the fan is on.</div>
    </div>`;
  }

  private _renderShape(i: number, l: LayerConfig): TemplateResult {
    const m = l.mask;
    const setMask = (patch: Partial<NonNullable<LayerConfig["mask"]>> | undefined) =>
      this._patchLayer(i, { mask: patch === undefined ? undefined : ({ ...(m ?? { type: "linear" }), ...patch } as LayerConfig["mask"]) });
    const blends = ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light",
      "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"];
    return html`<div class="section">
      <div class="grid2">
        <label>Corner radius
          <span class="pair"><input type="number" min="0" .value=${l.radius === undefined ? "" : String(parseFloat(String(l.radius)))} placeholder="card default"
            @change=${(e: Event) => {
              const v = (e.target as HTMLInputElement).value;
              this._patchLayer(i, { radius: v === "" ? undefined : Number(v) });
            }} /><span class="muted">px</span></span>
        </label>
        <label>Blend mode
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            this._patchLayer(i, { blend_mode: v === "normal" ? undefined : v });
          }}>
            ${blends.map((b) => html`<option value=${b} ?selected=${(l.blend_mode ?? "normal") === b}>${b.replace("-", " ")}</option>`)}
          </select>
        </label>
      </div>
      <label>Mask
        <select @change=${(e: Event) => {
          const v = (e.target as HTMLSelectElement).value;
          if (v === "none") setMask(undefined);
          else this._patchLayer(i, { mask: { ...(m ?? {}), type: v } as LayerConfig["mask"] });
        }}>
          ${[["none", "None"], ["linear", "Fade in a direction"], ["radial", "Fade from the centre"], ["circle", "Circle"], ["ellipse", "Ellipse"], ["image", "Picture (uses its transparency)"]].map(
            ([v, t]) => html`<option value=${v} ?selected=${(m?.type ?? "none") === v}>${t}</option>`,
          )}
        </select>
      </label>
      ${m && (m.type === "linear" || m.type === "radial")
        ? html`${m.type === "linear" ? this._range("Direction", Number(m.angle ?? 180), 0, 360, 1, "°", (n) => setMask({ angle: n })) : nothing}
            ${this._range("Fade starts", Number(m.start ?? 50), 0, 100, 1, "%", (n) => setMask({ start: n }))}
            ${this._range("Fade ends", Number(m.end ?? 100), 0, 100, 1, "%", (n) => setMask({ end: n }))}
            <label class="check"><input type="checkbox" .checked=${!!m.invert} @change=${(e: Event) => setMask({ invert: (e.target as HTMLInputElement).checked || undefined })} /> Invert</label>`
        : nothing}
      ${m?.type === "image"
        ? html`<label>Picture URL <input type="text" .value=${m.url ?? ""} placeholder="/local/mask.png"
            @change=${(e: Event) => setMask({ url: (e.target as HTMLInputElement).value.trim() || undefined })} /></label>`
        : nothing}
    </div>`;
  }

  // ---------- values from entities ----------

  private _linkBtn(i: number, key: BindableKey): TemplateResult {
    return html`<button class="link-btn" title="Follow an entity" @click=${(e: Event) => {
      e.preventDefault();
      this._patchLayer(i, { [key]: this._defaultBinding(key) });
    }}>🔗</button>`;
  }

  private _defaultBinding(key: BindableKey): Binding {
    const states = Object.keys(this._hass?.states ?? {});
    const sensor = states.find((s) => s.startsWith("sensor.")) ?? states[0] ?? "";
    if (key === "color" || key === "background") {
      const light = states.find((s) => s.startsWith("light.") || s.startsWith("switch.")) ?? sensor;
      return { entity: light, map: { on: "#ffc107", off: key === "color" ? "#9e9e9e" : "rgba(0,0,0,0.3)" } };
    }
    if (key === "rotation") return { entity: sensor, min: 0, max: 100, from: 0, to: 360 };
    if (key === "opacity") return { entity: sensor, min: 0, max: 100, from: 0.2, to: 1 };
    return { entity: sensor, min: 0, max: 100, from: 0, to: 100 };
  }

  private _bindingEditor(i: number, key: BindableKey, label: string, b: Binding): TemplateResult {
    const set = (patch: Partial<Binding>) => {
      const next: Record<string, unknown> = { ...b, ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      this._patchLayer(i, { [key]: next as unknown as Binding });
    };
    const mode = b.map ? "map" : b.min !== undefined && b.max !== undefined ? "range" : "raw";
    const num = (v: string) => (v === "" ? undefined : Number(v));
    const lengthKey = key === "x" || key === "y" || key === "width" || key === "height";
    const current = this._entityValue(b);
    return html`<div class="binding">
      <div class="binding-head">
        <b>${label}</b> follows an entity
        <button class="unlink" title="Stop following the entity" @click=${() => this._patchLayer(i, { [key]: undefined })}>Unlink</button>
      </div>
      <label>Entity <input type="text" list="lc-entities" .value=${b.entity}
        @change=${(e: Event) => set({ entity: (e.target as HTMLInputElement).value.trim() })} /></label>
      <label>Attribute (optional) <input type="text" .value=${b.attribute ?? ""} placeholder="state"
        @change=${(e: Event) => set({ attribute: (e.target as HTMLInputElement).value.trim() || undefined })} /></label>
      ${current !== undefined ? html`<div class="muted">Now: ${current}</div>` : nothing}
      <label>How
        <select .value=${mode} @change=${(e: Event) => {
          const m = (e.target as HTMLSelectElement).value;
          const d = this._defaultBinding(key);
          if (m === "range") set({ map: undefined, min: d.min ?? 0, max: d.max ?? 100, from: d.from ?? 0, to: d.to ?? 100 });
          else if (m === "map") set({ min: undefined, max: undefined, from: undefined, to: undefined, map: d.map ?? { on: 100, off: 0 } });
          else set({ min: undefined, max: undefined, from: undefined, to: undefined, map: undefined });
        }}>
          <option value="range" ?selected=${mode === "range"}>Map a number range</option>
          <option value="map" ?selected=${mode === "map"}>Match states</option>
          <option value="raw" ?selected=${mode === "raw"}>Use the value as is</option>
        </select>
      </label>
      ${mode === "range"
        ? html`<div class="grid2">
            <label>Entity from <input type="number" step="any" .value=${String(b.min ?? "")} @change=${(e: Event) => set({ min: num((e.target as HTMLInputElement).value) })} /></label>
            <label>to <input type="number" step="any" .value=${String(b.max ?? "")} @change=${(e: Event) => set({ max: num((e.target as HTMLInputElement).value) })} /></label>
            <label>${label} from <input type="number" step="any" .value=${String(b.from ?? "")} @change=${(e: Event) => set({ from: num((e.target as HTMLInputElement).value) })} /></label>
            <label>to <input type="number" step="any" .value=${String(b.to ?? "")} @change=${(e: Event) => set({ to: num((e.target as HTMLInputElement).value) })} /></label>
          </div>`
        : nothing}
      ${mode === "map"
        ? html`<label>One per line, state: value (use <i>default</i> for anything else)
            <textarea rows="3" .value=${Object.entries(b.map ?? {}).map(([k, v]) => `${k}: ${v}`).join("\n")}
              @change=${(e: Event) => {
                const map: Record<string, string | number> = {};
                for (const line of (e.target as HTMLTextAreaElement).value.split("\n")) {
                  const at = line.indexOf(":");
                  if (at < 1) continue;
                  const k = line.slice(0, at).trim();
                  const v = line.slice(at + 1).trim();
                  map[k] = v !== "" && isFinite(Number(v)) && !lengthKey ? Number(v) : v;
                }
                set({ map });
              }}></textarea></label>`
        : nothing}
      ${lengthKey && mode !== "map"
        ? html`<label>Unit <select @change=${(e: Event) => set({ unit: (e.target as HTMLSelectElement).value === "px" ? "px" : undefined })}>
            <option value="%" ?selected=${b.unit !== "px"}>%</option><option value="px" ?selected=${b.unit === "px"}>px</option>
          </select></label>`
        : nothing}
      <label>While unavailable <input type="text" .value=${String(b.default ?? "")} placeholder="leave the setting off"
        @change=${(e: Event) => {
          const v = (e.target as HTMLInputElement).value.trim();
          set({ default: v === "" ? undefined : isFinite(Number(v)) ? Number(v) : v });
        }} /></label>
    </div>`;
  }

  private _entityValue(b: Binding): string | undefined {
    const st = this._hass?.states?.[b.entity];
    if (!st) return undefined;
    const v = b.attribute ? st.attributes?.[b.attribute] : st.state;
    return v === undefined ? undefined : String(v);
  }

  // ---------- effects stack ----------

  /** Writes the layer's effects list and drops the older single settings it replaces. */
  private _setEffects(i: number, effects: Effect[]): void {
    this._patchLayer(i, { effects, shadow: undefined, blur: undefined, backdrop_blur: undefined, tint: undefined });
  }

  private _renderEffects(i: number, l: LayerConfig): TemplateResult {
    const fx = layerEffects(l);
    const set = (list: Effect[]) => this._setEffects(i, list);
    const update = (j: number, patch: Partial<Effect>) => set(fx.map((e, k) => (k === j ? ({ ...e, ...patch } as Effect) : e)));
    const types = Object.keys(EFFECTS) as EffectType[];
    return html`<div class="section">
      <div class="fx-head">
        <strong>Effects</strong>
        <span class="muted">applied top to bottom</span>
        <button class="add-fx" @click=${() => (this._fxMenu = !this._fxMenu)}>+ Add effect</button>
      </div>
      ${this._fxMenu
        ? html`<div class="fx-menu">
            ${types.map(
              (t) => html`<button @click=${() => {
                this._fxMenu = false;
                this._fxOpen = `${i}:${fx.length}`;
                set([...fx, newEffect(t)]);
              }}>${EFFECTS[t].label}</button>`,
            )}
          </div>`
        : nothing}
      ${fx.length === 0 ? html`<div class="muted">No effects yet.</div>` : nothing}
      ${fx.map((e, j) => {
        const def = EFFECTS[e.type];
        const open = this._fxOpen === `${i}:${j}`;
        return html`<div
          class="fx ${e.enabled === false ? "off" : ""}"
          @dragover=${(ev: DragEvent) => ev.preventDefault()}
          @drop=${(ev: DragEvent) => {
            ev.preventDefault();
            ev.stopPropagation();
            if (this._dragFx !== undefined && this._dragFx !== j) set(moveItem(fx, this._dragFx, j));
            this._dragFx = undefined;
          }}
        >
          <div class="fx-row">
            <span class="grip" title="Drag to reorder" draggable="true"
              @dragstart=${(ev: DragEvent) => {
                ev.stopPropagation();
                this._dragFx = j;
              }}>⋮⋮</span>
            <button class="icon" title=${e.enabled === false ? "Show effect" : "Hide effect"}
              @click=${() => update(j, { enabled: e.enabled === false ? undefined : false })}>${e.enabled === false ? "◌" : "◉"}</button>
            <span class="name fx-name" @click=${() => (this._fxOpen = open ? undefined : `${i}:${j}`)}>${open ? "▾" : "▸"} ${def?.label ?? e.type}</span>
            <button class="icon" title="Move up" ?disabled=${j === 0} @click=${() => set(moveItem(fx, j, j - 1))}>↑</button>
            <button class="icon" title="Move down" ?disabled=${j === fx.length - 1} @click=${() => set(moveItem(fx, j, j + 1))}>↓</button>
            <button class="icon danger" title="Remove effect" @click=${() => set(fx.filter((_, k) => k !== j))}>✕</button>
          </div>
          ${open && def ? html`<div class="fx-params">${def.params.map((p) => this._fxParam(e, p, (v) => update(j, { [p.key]: v })))}</div>` : nothing}
        </div>`;
      })}
    </div>`;
  }

  private _fxParam(e: Effect, p: ParamDef, set: (v: unknown) => void): TemplateResult {
    const v = param(e, p.key);
    if (p.kind === "color") return this._colorField(p.label, String(v), (c) => set(c ?? p.default));
    const unit = p.kind === "px" ? "px" : p.kind === "percent" ? "%" : p.kind === "angle" ? "°" : "";
    return this._range(p.label, Number(v), p.min ?? 0, p.max ?? 100, p.step ?? 1, unit, (n) => set(n));
  }

  /** Colour picker with an eyedropper (where the browser has one), a text box and a clear button. */
  private _colorField(label: string, value: string | undefined, set: (v: string | undefined) => void): TemplateResult {
    const hex = value && /^#[0-9a-f]{6}$/i.test(value) ? value : "#000000";
    const Dropper = (window as unknown as { EyeDropper?: new () => { open(): Promise<{ sRGBHex: string }> } }).EyeDropper;
    return html`<label>${label}
      <span class="pair">
        <input type="color" .value=${hex} @input=${(e: Event) => set((e.target as HTMLInputElement).value)} />
        ${Dropper
          ? html`<button title="Pick a colour from the screen" @click=${async (e: Event) => {
              e.preventDefault();
              try {
                const r = await new Dropper().open();
                set(r.sRGBHex);
              } catch {
                /* cancelled */
              }
            }}>Dropper</button>`
          : nothing}
        <input type="text" placeholder="none" .value=${value ?? ""}
          @change=${(e: Event) => set((e.target as HTMLInputElement).value || undefined)} />
        <button ?disabled=${!value} @click=${(e: Event) => { e.preventDefault(); set(undefined); }}>Clear</button>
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
    const bg = typeof l.background === "string" ? l.background : "default";
    const bgKind = l.background_image ? "picture" : l.background_gradient ? "gradient" : bg === "default" || bg === "transparent" ? bg : "custom";
    const bgMode = bg === "default" || bg === "transparent" ? bg : "custom";
    return html`
      <div class="section">
        <label>Name <input type="text" .value=${l.name ?? ""}
          @change=${(e: Event) => this._patchLayer(i, { name: (e.target as HTMLInputElement).value || undefined })} /></label>
        ${l.group
          ? html`<label>Group <input type="text" .value=${l.group} @change=${(e: Event) => {
              const v = (e.target as HTMLInputElement).value.trim();
              const old = l.group;
              this._setLayers(this._layers.map((x) => (x.group === old ? clean({ ...x, group: v || undefined }) : x)));
            }} /></label>`
          : nothing}
      </div>
      <div class="section grid2">
        ${this._lengthField(i, l, "x", "X")}
        ${this._lengthField(i, l, "y", "Y")}
        ${this._lengthField(i, l, "width", "Width")}
        ${this._lengthField(i, l, "height", "Height")}
      </div>
      <div class="section">
        ${isBinding(l.rotation)
          ? this._bindingEditor(i, "rotation", "Rotation", l.rotation)
          : html`<div class="with-link">${this._range("Rotation", Number(l.rotation ?? 0), -180, 180, 1, "°", (n) => this._patchLayer(i, { rotation: n || undefined }))}${this._linkBtn(i, "rotation")}</div>`}
        ${isBinding(l.opacity)
          ? this._bindingEditor(i, "opacity", "Opacity", l.opacity)
          : html`<div class="with-link">${this._range("Opacity", Number(l.opacity ?? 1), 0, 1, 0.01, "", (n) => this._patchLayer(i, { opacity: n === 1 ? undefined : n }))}${this._linkBtn(i, "opacity")}</div>`}
      </div>
      <div class="section">
        ${isBinding(l.background) ? this._bindingEditor(i, "background", "Background", l.background) : html`
        <div class="with-link"><div><label>Background
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            const off = { background_gradient: undefined, background_image: undefined };
            if (v === "gradient")
              this._patchLayer(i, { ...off, background: undefined, background_gradient: { type: "linear", angle: 180, colors: ["#3b6ee8", "#141e30"] } });
            else if (v === "picture") this._patchLayer(i, { ...off, background: undefined, background_image: { url: "", fit: "cover" } });
            else this._patchLayer(i, { ...off, background: v === "custom" ? "rgba(0,0,0,0.3)" : v === "default" ? undefined : v });
          }}>
            ${[["default", "Card default"], ["transparent", "Transparent"], ["custom", "Colour"], ["gradient", "Gradient"], ["picture", "Picture"]].map(
              ([v, t]) => html`<option value=${v} ?selected=${bgKind === v}>${t}</option>`,
            )}
          </select>
        </label>
        ${bgKind === "gradient" && l.background_gradient
          ? this._gradientEditor(l.background_gradient, (g) => this._patchLayer(i, { background_gradient: g }))
          : nothing}
        ${bgKind === "picture" && l.background_image
          ? html`<label>Picture URL <input type="text" .value=${l.background_image.url} placeholder="/local/photo.jpg or https://…"
                @change=${(e: Event) => this._patchLayer(i, { background_image: { ...l.background_image!, url: (e.target as HTMLInputElement).value.trim() } })} /></label>
              <div class="grid2">
                <label>Fit <select @change=${(e: Event) => this._patchLayer(i, { background_image: { ...l.background_image!, fit: (e.target as HTMLSelectElement).value as "cover" } })}>
                  ${[["cover", "Fill (crop)"], ["contain", "Fit inside"], ["stretch", "Stretch"], ["tile", "Tile"]].map(
                    ([v, t]) => html`<option value=${v} ?selected=${(l.background_image!.fit ?? "cover") === v}>${t}</option>`,
                  )}
                </select></label>
                <label>Position <select @change=${(e: Event) => this._patchLayer(i, { background_image: { ...l.background_image!, position: (e.target as HTMLSelectElement).value } })}>
                  ${["center", "top", "bottom", "left", "right", "top left", "top right", "bottom left", "bottom right"].map(
                    (v) => html`<option value=${v} ?selected=${(l.background_image!.position ?? "center") === v}>${v}</option>`,
                  )}
                </select></label>
              </div>`
          : nothing}
        ${bgKind === "custom"
          ? html`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(bg) ? bg : "#000000"}
                @input=${(e: Event) => this._patchLayer(i, { background: (e.target as HTMLInputElement).value })} />
              <input type="text" .value=${bg} @change=${(e: Event) => this._patchLayer(i, { background: (e.target as HTMLInputElement).value })} />
            </span></label>`
          : nothing}</div>
        ${this._linkBtn(i, "background")}</div>`}
      </div>
      <div class="section">
        ${isBinding(l.color)
          ? this._bindingEditor(i, "color", "Text and icon colour", l.color)
          : html`<div class="with-link">${this._colorField("Text and icon colour", l.color, (v) => this._patchLayer(i, { color: v }))}${this._linkBtn(i, "color")}</div>`}
      </div>
      <datalist id="lc-entities">${Object.keys(this._hass?.states ?? {}).map((id) => html`<option value=${id}></option>`)}</datalist>
      ${this._renderShape(i, l)}
      ${this._renderMotion(i, l)}
      ${this._renderEffects(i, l)}
      ${this._renderStyles(i, l)}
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
    :host([workspace]) .panels {
      flex-direction: column;
      align-items: stretch;
    }
    :host([workspace]) .panel {
      flex: none;
      width: 100%;
    }
    .panel,
    .grid2 > *,
    .pair > input,
    .pair > select {
      min-width: 0;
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
    .top-actions {
      display: flex;
      gap: 8px;
      margin: 8px 0;
    }
    .top-actions .icon-btn {
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: transparent;
      color: var(--primary-text-color);
      font: 500 13px var(--ha-font-family-body, sans-serif);
      cursor: pointer;
    }
    .top-actions .icon-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .big-view {
      display: block;
      flex: 1;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #03a9f4);
      background: transparent;
      color: var(--primary-color, #03a9f4);
      font: 500 14px var(--ha-font-family-body, sans-serif);
      cursor: pointer;
    }
    .link-btn {
      border: none;
      background: transparent;
      cursor: pointer;
      font-size: 13px;
      padding: 0 4px;
      opacity: 0.55;
    }
    label.len {
      position: relative;
    }
    label.len .link-btn {
      position: absolute;
      right: 0;
      top: 0;
    }
    .layer-row .icon.on {
      color: var(--primary-color, #03a9f4);
    }
    .link-btn:hover {
      opacity: 1;
    }
    .with-link {
      display: flex;
      align-items: flex-start;
      gap: 4px;
    }
    .with-link > :first-child {
      flex: 1;
    }
    .binding {
      grid-column: 1 / -1;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 8px;
      padding: 8px 10px;
      margin: 6px 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .binding-head {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
    }
    .binding-head .unlink {
      margin-left: auto;
      font-size: 12px;
      cursor: pointer;
    }
    .binding textarea {
      width: 100%;
      box-sizing: border-box;
      font-family: monospace;
    }
    .layer-row.multi {
      background: rgba(3, 169, 244, 0.12);
    }
    .group-tag {
      font-size: 10px;
      padding: 1px 6px;
      border-radius: 8px;
      background: var(--secondary-background-color, #eee);
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    .arrange {
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .arrange-row {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .arrange-row button {
      min-width: 32px;
      padding: 4px 8px;
      cursor: pointer;
    }
    .small-hint {
      font-size: 11px;
      margin-top: 6px;
    }
    .view-aids {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      margin: 4px 0 8px;
      font-size: 13px;
    }
    .saved-styles {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 6px;
    }
    .chip {
      display: inline-flex;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      border-radius: 14px;
      overflow: hidden;
    }
    .chip button {
      border: none;
      background: transparent;
      padding: 3px 8px;
      cursor: pointer;
      color: var(--primary-text-color);
    }
    .chip .chip-x {
      opacity: 0.5;
      padding: 3px 6px;
    }
    .style-name {
      flex: 1;
    }
    .note {
      align-self: center;
      font-size: 12px;
    }
    .thumb {
      position: relative;
      display: inline-block;
      flex: none;
      width: 40px;
      height: 24px;
      border-radius: 3px;
      overflow: hidden;
      background: repeating-conic-gradient(rgba(127, 127, 127, 0.25) 0 25%, transparent 0 50%) 0 0 / 8px 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
    }
    .thumb-layer {
      position: absolute;
      box-sizing: border-box;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 1px;
    }
    .launcher {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      padding: 24px 8px;
    }
    .edit-btn {
      width: 100%;
      padding: 14px;
      font: 500 16px var(--ha-font-family-body, sans-serif);
      border: none;
      border-radius: 10px;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      cursor: pointer;
    }
    .design-size {
      flex: 1 1 100%;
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
    .fx-head {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .fx-head .add-fx {
      margin-left: auto;
    }
    .fx-menu {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      padding: 6px;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
    }
    .fx {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
      padding: 2px 6px;
    }
    .fx.off .fx-name {
      opacity: 0.5;
    }
    .fx-row {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .fx-name {
      cursor: pointer;
      font-size: 13px;
    }
    .fx-params {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 6px 0 4px 20px;
    }
    .icon.danger {
      color: var(--error-color, #db4437);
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
