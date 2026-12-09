import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { bus, emit, type PatchDetail } from "./bus";
import { alignRects, convertUnit, distributeRects, fromPx, moveItem, unitOf, type AlignMode, type Unit } from "./geometry";
import { PRESETS, presetSize } from "./presets";
import { openExpanded } from "./expand";
import { SHAPES, type GradientConfig, type ShapeConfig } from "./shape";
import { ADJUST_DEFAULTS, ANIMATIONS, ANIM_EASINGS } from "./style";
import { containers, descendants, designFor, inLayout, layerTree, newId, rescaleY, routeLayout } from "./layout";
import { renderTemplate } from "./template";
import { valueOptions } from "./rte";
import { cameraOf } from "./camera";
import { isBinding, type Binding, type BindableKey } from "./bind";
import type { ActionConfig, AdjustConfig, Condition, Hass, LayerCardConfig, LayerConfig, LayerSettings, ControlConfig, Override, VideoConfig } from "./types";
import { isStreamName, videoKind } from "./video";
import { CONTROL_STYLES, controlChoices, controlTarget } from "./control";
import "./iconpicker";
import { entitySelector, haSelector, haSelectorReady, loadHaSelector } from "./haselect";
import { assetFile, designConfig, designFileName, exportDesign, parseDesign, renameIds, suggestEntities, type DesignFile } from "./design";
import { BUILTIN_TEMPLATES, mergeTemplates, remoteTemplates } from "./templates";
import { BLENDABLE, BLEND_MODES, OUTER_FX, EFFECTS, layerEffects, newEffect, overlayGradient, param, type Effect, type EffectType, type ParamDef } from "./effects";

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
    _picEntity: { state: true },
    _config: { state: true },
    _selected: { state: true },
    _multi: { state: true },
    _note: { state: true },
    _addMenu: { state: true },
    _panel: { state: true },
    _pops: { state: true },
    _popTop: { state: true },
    _haReady: { state: true },
    _pickerReady: { state: true },
    _dashWidth: { state: true },
    _widthMode: { state: true },
    _customWidth: { state: true },
    _measured: { state: true },
    _fxMenu: { state: true },
    _fxOpen: { state: true },
    _menu: { state: true },
    _modal: { state: true },
    _addTab: { state: true },
    _areaQuery: { state: true },
    _picked: { state: true },
    _open: { state: true },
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
  /** The floating window in front. */
  private _popTop = "";
  /** Panels popped out into floating windows, with where they are. */
  private _pops: Record<string, { x: number; y: number; w: number; h: number }> = (() => {
    try {
      return JSON.parse(localStorage.getItem("layer-card-pops") ?? "{}");
    } catch {
      return {};
    }
  })();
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
  /** Right-click menu at a screen position, for a layer (or -1 for the empty canvas). */
  private _menu?: { index: number; x: number; y: number; under?: number[] };
  /** Pop-up: the card editor, adding a layer (or changing a layer's card), or a shared space's options. */
  private _modal?: { kind: "card" | "add" | "change" | "share" | "designs" | "design" | "export"; index: number };
  /** The design being opened (starter design or file), with the entities and pictures picked for it. */
  private _design?: { file: DesignFile; map: Record<string, string>; pics: Record<string, File>; busy?: string; error?: string };
  private _templates: DesignFile[] = BUILTIN_TEMPLATES;
  private _thumbs = new Map<string, HTMLElement & { hass?: unknown; setConfig?: (c: unknown) => void; _lcJson?: string }>();
  private _picUrls = new Map<File, string>();
  private _galleryOffered = false;
  private _export?: { name: string; busy?: boolean; note?: string };
  private _addTab: "card" | "entity" = "card";
  private _areaQuery = "";
  /** Entities ticked in the Add by entity tab. */
  private _picked: string[] = [];
  /** Areas and devices opened in the Add by entity tree. */
  private _open = new Set<string>();
  private _previews = new Map<string, HTMLElement>();

  private _hassTimer?: number;
  set hass(h: Hass | undefined) {
    const first = !this._hass;
    this._hass = h;
    // Home Assistant sends new states many times a second; the form only shows a few live values,
    // so it catches up at most once a second instead of re-rendering on every change.
    if (first || !this.workspace) {
      this.requestUpdate("hass");
      return;
    }
    if (!this._hassTimer)
      this._hassTimer = window.setTimeout(() => {
        this._hassTimer = undefined;
        this.requestUpdate("hass");
      }, 1000);
  }

  private _idCache: { n: number; ids: string[]; list?: TemplateResult } = { n: -1, ids: [] };
  /** Entity ids, sorted; rebuilt only when entities are added or removed. */
  private _entityIds(): string[] {
    const st = this._hass?.states ?? {};
    const n = Object.keys(st).length;
    if (n !== this._idCache.n) this._idCache = { n, ids: Object.keys(st).sort() };
    return this._idCache.ids;
  }

  private _entityList(): TemplateResult {
    this._entityIds();
    if (!this._idCache.list)
      this._idCache.list = html`<datalist id="lc-entities">${this._idCache.ids.map((id) => html`<option value=${id}></option>`)}</datalist>`;
    return this._idCache.list;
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
  /** ＋ / － page under the canvas: the layout's canvas grows or shrinks by one screen, layers stay where they are. */
  private _onBusPages = (e: Event): void => {
    if (!this.workspace) return;
    const c = this._config;
    if (!c?.design) return;
    const lay = bus().layout || undefined;
    const from = designFor(c, lay)?.pages ?? 1;
    const to = Math.max(1, from + Number((e as CustomEvent<number>).detail || 0));
    if (to === from) return;
    const withPages = (d: NonNullable<LayerCardConfig["design"]>): NonNullable<LayerCardConfig["design"]> => {
      const { pages: _old, ...rest } = d;
      return to > 1 ? { ...rest, pages: to } : rest;
    };
    const others = (c.layouts ?? []).filter((x) => x.id !== lay).map((x) => x.id);
    const layers = this._layers.map((l) => {
      if (l.folder || l.share) return l;
      if (lay) {
        const g = inLayout(l, lay);
        return { ...l, ...routeLayout(l, { y: rescaleY(g.y, from, to), height: rescaleY(g.height, from, to) } as Partial<LayerConfig>, lay) } as LayerConfig;
      }
      // The default canvas: other layouts that use these positions keep the old ones.
      const keep: Record<string, LayerSettings> = { ...(l.layouts ?? {}) };
      for (const id of others) {
        const g = { ...(keep[id] ?? {}) } as Record<string, unknown>;
        if (g.y === undefined && l.y !== undefined) g.y = l.y;
        if (g.height === undefined && l.height !== undefined) g.height = l.height;
        if (Object.keys(g).length) keep[id] = g as LayerSettings;
      }
      return clean({ ...l, y: rescaleY(l.y, from, to), height: rescaleY(l.height, from, to), layouts: Object.keys(keep).length ? keep : undefined } as LayerConfig);
    });
    if (lay) {
      const list = (c.layouts ?? []).map((x) => (x.id === lay ? { ...x, design: withPages(x.design && x.design.width > 0 ? x.design : c.design!) } : x));
      this._patchCard({ layouts: list });
    } else this._patchCard({ design: withPages(c.design) });
    this._setLayers(layers as LayerConfig[]);
  };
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
    if (e.key === "Escape" && (this._modal || this._menu)) {
      e.preventDefault();
      e.stopPropagation();
      this._menu = undefined;
      this._openModal(undefined);
      return;
    }
    if (this._modal) return;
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
    if (!haSelectorReady()) loadHaSelector().then((ok) => ok && this.requestUpdate());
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
    b.addEventListener("pages", this._onBusPages);
    b.addEventListener("redo", this._onBusRedo);
    b.addEventListener("context", this._onBusContext);
    b.addEventListener("share", this._onBusShare);
    b.addEventListener("mode-reset", this._onModeReset);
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
    b.removeEventListener("pages", this._onBusPages);
    b.removeEventListener("patch", this._onBusPatch);
    b.removeEventListener("select", this._onBusSelect);
    b.removeEventListener("multi", this._onBusMulti);
    b.removeEventListener("measured", this._onBusMeasured);
    b.removeEventListener("context", this._onBusContext);
    b.removeEventListener("share", this._onBusShare);
    b.removeEventListener("mode-reset", this._onModeReset);
    if (this.workspace) {
      b.gradEdit = undefined;
      b.layout = "";
    }
    if (this._timer) window.clearInterval(this._timer);
    window.removeEventListener("keydown", this._onKey, true);
    emit("state");
  }

  private _onBusContext = (e: Event): void => {
    const d = (e as CustomEvent<{ index: number; x: number; y: number; under?: number[] }>).detail;
    if (d.index >= 0 && d.index !== this._selected && !this._multi.includes(d.index)) this._selected = d.index;
    this._menu = d;
  };

  private _onBusShare = (e: Event): void => {
    const i = (e as CustomEvent<number>).detail;
    this._select(i);
    this._openModal({ kind: "share", index: i });
  };

  private _onModeReset = (e: Event): void => {
    const m = (e as CustomEvent<string>).detail;
    const i = this._selected;
    if (i < 0) return;
    if (m === "transform") this._patchLayer(i, { skew_x: undefined, skew_y: undefined, warp: undefined });
    else if (m === "crop") this._patchLayer(i, { crop: undefined });
  };

  private _openModal(m: LayerCardEditor["_modal"]): void {
    this._modal = m;
    this._menu = undefined;
    this._cp = undefined;
    (bus() as unknown as { modal?: boolean }).modal = !!m;
    if (m && (m.kind === "add" || m.kind === "change")) {
      this._picked = [];
      this._previews.clear();
    }
  }

  /** Lets the canvas show gradient handles for the gradient open in the side panel. */
  protected updated(): void {
    if (!this.workspace) return;
    const b = bus();
    const i = this._selected;
    const l = this._layers[i];
    let g: typeof b.gradEdit;
    const fxJ = l && this._fxOpen?.startsWith(`${i}:`) ? Number(this._fxOpen.split(":")[1]) : -1;
    const openFx = fxJ >= 0 ? layerEffects(l!)[fxJ] : undefined;
    if (!l && this._config?.background_gradient && !this._config.background_image?.url) g = { index: -1, key: "card" };
    else if (openFx?.type === "gradient_overlay" && openFx.enabled !== false) g = { index: i, key: `fx:${fxJ}` };
    else if (l && this._panel === "shape" && l.shape?.gradient) g = { index: i, key: "shape" };
    else if (l && this._panel !== "shape" && this._panel !== "card" && l.background_gradient && !l.background_image?.url) g = { index: i, key: "background" };
    if (JSON.stringify(g) !== JSON.stringify(b.gradEdit)) {
      b.gradEdit = g;
      emit("state");
    }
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
    if (this._config && d.index === -1) {
      // The card's own background gradient, dragged on the canvas.
      this._live = !d.commit;
      this._commit(clean({ ...this._config, ...(d.patch as Partial<LayerCardConfig>) }), d.commit);
      return;
    }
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
    const add = (data?.layers ?? []).filter((l) => l && ((l.card && l.card.type) || l.shape || l.text || l.picture || l.video || l.control || l.adjust || l.folder || l.share));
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
      localStorage.setItem("layer-card-view", JSON.stringify({ grid: b.grid, rulers: b.rulers, showAll: b.showAll }));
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

  /** Puts the selected layers in a new folder (or shared space), placed where the topmost of them was. */
  private _wrap(kind: "folder" | "share"): void {
    const sel = this._selection();
    if (!sel.length) return;
    const ls = this._layers;
    const id = newId(kind === "folder" ? "folder" : "space");
    const top = Math.max(...sel);
    const parent = ls[sel[0]]?.parent;
    const names = new Set(ls.map((l) => l.name));
    let n = 1;
    const base = kind === "folder" ? "Folder" : "Shared space";
    while (names.has(`${base} ${n}`)) n++;
    const box: LayerConfig = kind === "folder"
      ? { name: `${base} ${n}`, id, folder: {} }
      : (() => {
          const b = bus();
          const rs = sel.map((i) => b.rects[i]).filter((r) => r && r.width);
          const W = b.canvas.width || 1;
          const H = b.canvas.height || 1;
          const l = rs.length ? Math.min(...rs.map((r) => r.left)) : 0;
          const t = rs.length ? Math.min(...rs.map((r) => r.top)) : 0;
          const r2 = rs.length ? Math.max(...rs.map((r) => r.left + r.width)) : W;
          const b2 = rs.length ? Math.max(...rs.map((r) => r.top + r.height)) : H;
          const pc = (v: number, of: number) => Math.round((v / of) * 1000) / 10;
          return { name: `${base} ${n}`, id, share: { arrange: "row", gap: 8 }, x: `${pc(l, W)}%`, y: `${pc(t, H)}%`, width: `${pc(r2 - l, W)}%`, height: `${pc(b2 - t, H)}%` } as LayerConfig;
        })();
    if (parent && kind === "folder") box.parent = parent;
    const layers = ls.map((l, i) => (sel.includes(i) ? clean({ ...l, parent: id, group: undefined }) : l));
    layers.splice(top + 1, 0, box);
    this._setMulti([]);
    this._setLayers(layers);
    this._select(top + 1);
    if (kind === "share") this._openModal({ kind: "share", index: top + 1 });
  }

  /** Takes layers out of their folder or shared space; on a container, empties it and removes it. */
  private _unwrap(): void {
    const sel = this._selection();
    const ls = this._layers;
    const boxes = sel.filter((i) => ls[i]?.folder || ls[i]?.share);
    const ids = new Set(boxes.map((i) => ls[i].id));
    const layers = ls
      .map((l, i) => {
        if (boxes.includes(i)) return undefined;
        if (l.parent && ids.has(l.parent)) return clean({ ...l, parent: ls[boxes.find((b) => ls[b].id === l.parent)!].parent });
        if (sel.includes(i) && l.parent) {
          const p = containers(ls).get(l.parent);
          return clean({ ...l, parent: p !== undefined ? ls[p].parent : undefined });
        }
        if (sel.includes(i) && l.group) return clean({ ...l, group: undefined });
        return l;
      })
      .filter((l): l is LayerConfig => !!l);
    this._setMulti([]);
    this._setLayers(layers);
    this._select(-1);
  }

  /** Moves a layer into a folder or shared space (or out to the top with ""). */
  private _setParent(i: number, parent: string): void {
    this._patchLayer(i, { parent: parent || undefined, group: undefined });
  }

  private _renderArrange(): TemplateResult {
    const m = this._multi;
    const anyGroup = (m.length ? m : [this._selected]).some((i) => this._layers[i]?.group || this._layers[i]?.parent);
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
        ${m.length >= 2 ? html`<button title="Put them in a folder" @click=${() => this._wrap("folder")}>📁 Folder</button>` : nothing}
        ${m.length >= 2 ? html`<button title="Make them share one space" @click=${() => this._wrap("share")}>▦ Share space</button>` : nothing}
        ${anyGroup ? html`<button @click=${() => this._unwrap()}>Take out</button>` : nothing}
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

  /** Home Assistant's icon picker, with our own grid (which also has emoji) as a fallback and for emoji. */
  private _iconField(value: string | undefined, set: (v: string) => void): TemplateResult {
    const own = (): TemplateResult => html`<layer-card-icon-picker .value=${value ?? ""} @value-changed=${(e: CustomEvent<{ value: string }>) => {
      e.stopPropagation();
      set(e.detail.value);
    }}></layer-card-icon-picker>`;
    if (!this._hass || !haSelectorReady()) return own();
    const emoji = !!value && !value.includes(":");
    return html`${haSelector(this._hass, { icon: {} }, emoji ? undefined : value || undefined, (v) => set(typeof v === "string" ? v : ""), { label: "Icon", fallback: own })}
      <details class="emoji-pick" ?open=${emoji}><summary>Emoji or icon grid${emoji ? html` · ${value}` : nothing}</summary>${own()}</details>`;
  }

  /** Chooses between a Home Assistant action and one that works inside this card. */
  private _actionWhere(label: string, a: ActionConfig | undefined, set: (v: ActionConfig | undefined) => void): TemplateResult {
    const local = a?.action === "layer-card";
    return html`<div class="seg-row" role="radiogroup" aria-label=${`${label}: what it does`}>
      <button class=${local ? "" : "on"} role="radio" aria-checked=${local ? "false" : "true"} @click=${() => local && set(undefined)}>Home Assistant action</button>
      <button class=${local ? "on" : ""} role="radio" aria-checked=${local ? "true" : "false"} @click=${() => !local && set({ action: "layer-card" })}>In this card</button>
    </div>`;
  }

  /**
   * A `layer-card` action: for each layer (by id or name), leave it, show it, hide it or toggle it; scroll to a
   * page; and put things back after some seconds. Popups are a hidden folder and a button that shows it.
   */
  private _localActionEditor(a: ActionConfig, set: (v: ActionConfig | undefined) => void): TemplateResult {
    const list = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : v ? [String(v)] : []);
    const show = list(a.show);
    const hide = list(a.hide);
    const toggle = list(a.toggle);
    const keys = [...new Set(this._layers.map((l) => (l.id as string | undefined) || l.name).filter((x): x is string => !!x))];
    const what = (k: string) => (show.includes(k) ? "show" : hide.includes(k) ? "hide" : toggle.includes(k) ? "toggle" : "");
    const put = (k: string, v: string) => {
      const out = (arr: string[], on: boolean) => {
        const n = arr.filter((x) => x !== k);
        if (on) n.push(k);
        return n.length ? (n.length === 1 ? n[0] : n) : undefined;
      };
      const next: Record<string, unknown> = { ...a, show: out(show, v === "show"), hide: out(hide, v === "hide"), toggle: out(toggle, v === "toggle") };
      for (const key of Object.keys(next)) if (next[key] === undefined) delete next[key];
      set(next as ActionConfig);
    };
    const d = this._config ? designFor(this._config, bus().layout) : undefined;
    const pages = d?.pages ?? 1;
    const num = (key: "page" | "reset_after", v: string) => {
      const next: Record<string, unknown> = { ...a, [key]: v === "" ? undefined : Number(v) };
      if (next[key] === undefined) delete next[key];
      set(next as ActionConfig);
    };
    return html`<div class="local-action">
      <div class="muted">Show, hide or toggle layers in this card, without a helper in Home Assistant. For a popup, put its layers in a hidden folder and show the folder from a button; a button inside it can hide it again. They reset when the page reloads.</div>
      ${keys.length
        ? html`<div class="local-list">${keys.map(
            (k) => html`<label class="inline">${k}
              <select @change=${(e: Event) => put(k, (e.target as HTMLSelectElement).value)}>
                ${[["", "Leave"], ["show", "Show"], ["hide", "Hide"], ["toggle", "Toggle"]].map(([v, t]) => html`<option value=${v} ?selected=${what(k) === v}>${t}</option>`)}
              </select></label>`,
          )}</div>`
        : html`<div class="muted">Give layers names to show or hide them here.</div>`}
      ${pages > 1 || a.page !== undefined
        ? html`<label>Scroll to page <input type="number" min="1" max=${pages} .value=${a.page === undefined ? "" : String(a.page)} placeholder="stay"
            @change=${(e: Event) => num("page", (e.target as HTMLInputElement).value)} /></label>`
        : nothing}
      <label>Put back after <input type="number" min="0" step="1" .value=${a.reset_after === undefined ? "" : String(a.reset_after)} placeholder="never"
        @change=${(e: Event) => num("reset_after", (e.target as HTMLInputElement).value)} /> seconds</label>
    </div>`;
  }

  /**
   * Home Assistant's own action editor (toggle, more info, navigate with its view picker, URL, perform action
   * with its action, target and data editors, assist…). `undefined` means none or the default.
   */
  private _haAction(label: string, value: ActionConfig | undefined, set: (v: ActionConfig | undefined) => void, helper?: string): TemplateResult {
    return haSelector(
      this._hass,
      { ui_action: {} },
      value,
      (v) => {
        const a = v as ActionConfig | undefined;
        set(a && typeof a === "object" && a.action ? a : undefined);
      },
      { label, helper, fallback: () => html`` },
    );
  }

  /**
   * An entity field: Home Assistant's own entity picker (search, icons, areas) when it is loaded,
   * otherwise a text box that suggests entity ids. `domains` limits what it offers.
   */
  private _entityField(label: string, value: string | undefined, set: (id: string) => void, domains?: string[], placeholder = ""): TemplateResult {
    const id = `lc-ents-${(domains ?? ["all"]).join("-")}`;
    return haSelector(this._hass, entitySelector(domains), value || undefined, (v) => set(typeof v === "string" ? v : ""), {
      label,
      placeholder,
      fallback: () => html`<label>${label} <input type="text" list=${id} .value=${value ?? ""} placeholder=${placeholder}
          @change=${(e: Event) => set((e.target as HTMLInputElement).value.trim())} /></label>
        <datalist id=${id}>${this._entityIds()
          .filter((e) => !domains?.length || domains.includes(e.split(".")[0]))
          .map((e) => html`<option value=${e}>${(this._hass?.states?.[e]?.attributes?.friendly_name as string) ?? ""}</option>`)}</datalist>`,
    });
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
    patch = routeLayout(layers[i], patch, bus().layout || undefined);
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
      ${colors.map((c, k) => {
        const pos = typeof g.stops?.[k] === "number" ? g.stops[k] : colors.length > 1 ? Math.round((k / (colors.length - 1)) * 100) : 0;
        const allStops = () => colors.map((_, j) => (typeof g.stops?.[j] === "number" ? g.stops[j] : colors.length > 1 ? Math.round((j / (colors.length - 1)) * 100) : 0));
        return html`<div class="with-link">
          ${this._colorField(`Colour ${k + 1}`, c, (v) => set({ ...g, colors: colors.map((x, j) => (j === k ? v ?? "transparent" : x)) }))}
          <span class="pair stop-pos"><input type="number" class="small" min="0" max="100" .value=${String(pos)} title="Where this colour sits (%)"
            @change=${(e: Event) => {
              const st = allStops();
              st[k] = Math.max(0, Math.min(100, Number((e.target as HTMLInputElement).value) || 0));
              set({ ...g, stops: st });
            }} /><span class="muted">%</span></span>
          ${colors.length > 2
            ? html`<button class="link-btn" title="Remove this colour" @click=${() => set({ ...g, colors: colors.filter((_, j) => j !== k), stops: g.stops?.filter((_, j) => j !== k) })}>✕</button>`
            : nothing}
        </div>`;
      })}
      <button @click=${() => set({ ...g, colors: [...colors, colors[colors.length - 1] ?? "#ffffff"], stops: g.stops ? [...g.stops, 100] : undefined })}>+ Colour stop</button>
      <div class="muted">Tip: drag the gradient's ends and colours on the canvas. Click its line to add a colour.</div>`;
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
    const src = this._layers[i];
    const copy = JSON.parse(JSON.stringify(src)) as LayerConfig;
    copy.name = `${copy.name ?? "Layer"} copy`;
    const layers = [...this._layers];
    // A folder or shared space is copied with everything in it, under new ids.
    const inner = (src.folder || src.share) ? descendants(this._layers, i) : [];
    const ids = new Map<string, string>();
    const fresh = (l: LayerConfig) => {
      if (l.id) {
        const n = newId(l.folder ? "folder" : "space");
        ids.set(l.id, n);
        l.id = n;
      }
    };
    fresh(copy);
    const kids = inner.map((k) => {
      const c = JSON.parse(JSON.stringify(this._layers[k])) as LayerConfig;
      fresh(c);
      return c;
    });
    for (const c of kids) if (c.parent && ids.has(c.parent)) c.parent = ids.get(c.parent);
    layers.splice(i + 1, 0, ...kids, copy);
    this._setLayers(layers);
    this._select(i + 1 + kids.length);
  }

  private _delete(i: number): void {
    const base = this._multi.length ? [...new Set([...this._multi, i])] : [i];
    const gone = [...new Set(base.flatMap((j) => [j, ...descendants(this._layers, j)]))].filter((j) => j >= 0);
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
    if (!this._galleryOffered && this._config.layers.length === 0) {
      this._galleryOffered = true;
      queueMicrotask(() => this._openGallery());
    } else this._galleryOffered = true;
    return html`
      <div class="editor">
        ${this._popped("canvas") ? nothing : html`<div class="canvas-unit">${this._popBtn("canvas")}${this._renderCanvasUnit()}</div>`}
        <div class="panels">
          ${this._popped("layers") ? nothing : this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
        ${this._renderFloats()}
        ${this._menu ? this._renderMenu() : nothing}
        ${this._modal ? this._renderModal() : nothing}
      </div>
    `;
  }

  /** Card-wide settings, device layouts and view aids: the top of the side panel. */
  private _renderCanvasUnit(): TemplateResult {
    return html`
        ${this._renderCardSettings()}
        ${this._renderLayouts()}
        ${this._config!.design ? nothing : this._renderWidthControl()}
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
          Right-click for more, T for Free Transform, C to crop, ? for every shortcut.
        </div>`;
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
      <label class="check"><input type="checkbox" .checked=${!!c.show_outside}
        @change=${(e: Event) => this._patchCard({ show_outside: (e.target as HTMLInputElement).checked || undefined })} />
        Show layers past the edge on the dashboard</label>
      <div class="muted">Off: anything outside the frame (a swaying folder, a glow, a layer hanging over the edge) is cut off at the edge.</div>
    `;
  }

  private _renderCardSettings(): TemplateResult {
    const c = this._config!;
    const bg = c.background ?? "default";
    const kind = c.background_video ? "video" : c.background_image ? "picture" : c.background_gradient ? "gradient" : bg === "default" || bg === "transparent" ? bg : "custom";
    const img = c.background_image;
    return html`
      <div class="row card-settings">
        <div class="actions design-file">
          <button title="Save this card, with its pictures, in one file" @click=${() => this._openModal({ kind: "export", index: -1 })}>⤓ Export design</button>
          <button title="Open a design file someone shared" @click=${() => this._pickDesignFile()}>⤒ Import design</button>
          <button @click=${() => this._openGallery()}>✨ Starter designs</button>
        </div>
        ${this._renderCanvasSettings()}
        <label>Card background
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            const off = { background_gradient: undefined, background_image: undefined, background_video: undefined };
            if (v === "video") this._patchCard({ ...off, background: undefined, background_video: { source: "url", url: "", fit: "cover" } });
            else if (v === "gradient") this._patchCard({ ...off, background: undefined, background_gradient: { type: "linear", angle: 180, colors: ["#3b6ee8", "#141e30"] } });
            else if (v === "picture") this._patchCard({ ...off, background: undefined, background_image: { url: "", fit: "cover" } });
            else this._patchCard({ ...off, background: v === "custom" ? "#00000080" : v === "default" ? undefined : v });
          }}>
            ${[["default", "Default"], ["transparent", "Transparent"], ["custom", "Colour"], ["gradient", "Gradient"], ["picture", "Picture"], ["video", "Video"]].map(
              ([v, t]) => html`<option value=${v} ?selected=${kind === v}>${t}</option>`,
            )}
          </select>
        </label>
        ${kind === "custom"
          ? html`<label>Colour <span class="pair"><input type="color" .value=${/^#[0-9a-f]{6}$/i.test(bg) ? bg : "#000000"}
                @input=${(e: Event) => this._patchCard({ background: (e.target as HTMLInputElement).value })} />
              <input type="text" .value=${bg} @change=${(e: Event) => this._patchCard({ background: (e.target as HTMLInputElement).value })} /></span></label>`
          : nothing}
        ${kind !== "transparent"
          ? html`<div class="card-bg-opacity">${this._range("Background opacity", Number(c.background_opacity ?? 1), 0, 1, 0.01, "", (n) => this._patchCard({ background_opacity: n >= 1 ? undefined : n }))}</div>`
          : nothing}
      </div>
      ${kind === "video" && c.background_video
        ? html`<div class="card-bg-extra">${this._videoFields(c.background_video, (v) => this._patchCard({ background_video: v }), "cardbg")}</div>`
        : nothing}
      ${kind === "gradient" && c.background_gradient
        ? html`<div class="card-bg-extra">${this._gradientEditor(c.background_gradient, (g) => this._patchCard({ background_gradient: g }))}
            <div class="muted">The card's gradient handles show on the canvas while no layer is selected (click the empty area around the canvas).</div></div>`
        : nothing}
      ${kind === "picture" && img
        ? html`<div class="card-bg-extra">
            ${this._pictureField("Picture", img.url, "/local/wallpaper.jpg or https://…", (url) => this._patchCard({ background_image: { ...img, url } }))}
            <div class="grid2">
              <label>Fit <select @change=${(e: Event) => this._patchCard({ background_image: { ...img, fit: (e.target as HTMLSelectElement).value as "cover" } })}>
                ${[["cover", "Fill (crop)"], ["contain", "Fit inside"], ["stretch", "Stretch"], ["tile", "Tile"]].map(([v, t]) => html`<option value=${v} ?selected=${(img.fit ?? "cover") === v}>${t}</option>`)}
              </select></label>
              <label>Position <select @change=${(e: Event) => this._patchCard({ background_image: { ...img, position: (e.target as HTMLSelectElement).value } })}>
                ${["center", "top", "bottom", "left", "right", "top left", "top right", "bottom left", "bottom right"].map((v) => html`<option value=${v} ?selected=${(img.position ?? "center") === v}>${v}</option>`)}
              </select></label>
            </div>
            ${this._refreshField(img, (v) => this._patchCard({ background_image: v }))}
          </div>`
        : nothing}
    `;
  }

  private _kindIcon(l: LayerConfig): string {
    if (l.folder) return "📁";
    if (l.share) return "▦";
    if (l.adjust) return "◐";
    if (l.text) return "T";
    if (l.shape) return "◆";
    if (l.picture) return "🖼";
    if (l.video) return "🎬";
    if (l.control) return "🎚";
    return "";
  }

  /** Clicking a row: a folder or shared space selects everything in it, so it moves as one. */
  private _rowClick(e: MouseEvent, i: number): void {
    const l = this._layers[i];
    const sel = this._selected;
    if (e.shiftKey || e.ctrlKey || e.metaKey) {
      const cur = this._multi.length ? this._multi : sel >= 0 ? [sel] : [];
      const next = cur.includes(i) ? cur.filter((j) => j !== i) : [...cur, i];
      this._setMulti(next);
      this._select(next.includes(i) ? i : (next[next.length - 1] ?? -1));
    } else {
      const inner = l.folder && !e.altKey ? descendants(this._layers, i) : [];
      this._setMulti(inner.length ? [i, ...inner] : l.group && !e.altKey ? this._layers.flatMap((x, j) => (x.group === l.group ? [j] : [])) : []);
      this._select(i);
    }
    if (this._panel === "picker") this._panel = "settings";
  }

  private _renderRow(i: number, depth: number, tree: ReturnType<typeof layerTree>): TemplateResult {
    const l = this._layers[i];
    const sel = this._selected;
    const box = !!(l.folder || l.share);
    const kids = tree.kids.get(i) ?? [];
    const collapsed = !!l.folder?.collapsed || (!!l.share && !!(l.share as { collapsed?: boolean }).collapsed);
    return html`<div
        class="layer-row ${i === sel ? "selected" : ""} ${this._multi.includes(i) && i !== sel ? "multi" : ""} ${box ? "container" : ""}"
        style="padding-left:${4 + depth * 16 + (l.clip_to_below ? 18 : 0)}px"
        @dragover=${(e: DragEvent) => e.preventDefault()}
        @drop=${(e: DragEvent) => {
          e.preventDefault();
          const from = this._dragRow;
          this._dragRow = undefined;
          if (from === undefined || from === i) return;
          const moving = this._layers[from];
          // Dropping on a folder or shared space puts the layer inside it; elsewhere it takes that row's place.
          const into = box && !(moving.share && l.share) && !descendants(this._layers, from).includes(i) ? l.id : l.parent;
          let layers = moveItem(this._layers, from, i);
          const at = layers.indexOf(moving);
          layers = layers.map((x, k) => (k === at ? clean({ ...x, parent: into, group: undefined }) : x));
          this._setMulti([]);
          this._setLayers(layers);
          this._select(at);
        }}
        @click=${(e: MouseEvent) => {
          if (e.altKey && !box) {
            e.preventDefault();
            this._toggleClip(i);
            return;
          }
          this._rowClick(e, i);
        }}
        @contextmenu=${(e: MouseEvent) => {
          e.preventDefault();
          if (!this._multi.includes(i)) this._rowClick(new MouseEvent("click"), i);
          this._menu = { index: i, x: e.clientX, y: e.clientY };
        }}
      >
        ${box
          ? html`<button class="twisty" title=${collapsed ? "Open" : "Close"} @click=${(e: Event) => {
              e.stopPropagation();
              if (l.folder) this._patchLayer(i, { folder: { ...l.folder, collapsed: collapsed ? undefined : true } });
              else this._patchLayer(i, { share: { ...l.share!, collapsed: collapsed ? undefined : true } as LayerConfig["share"] });
            }}>${collapsed ? "▸" : "▾"}</button>`
          : nothing}
        <span class="grip" title="Drag to reorder, or onto a folder" draggable="true" @dragstart=${() => (this._dragRow = i)}>⋮⋮</span>
        ${box || l.adjust || l.text ? html`<span class="kind">${this._kindIcon(l)}</span>` : this._thumb(i, l)}
        ${l.clip_to_below ? html`<span class="clip-mark" title="Clipped to the layer below. Alt+click to release">↳</span>` : nothing}
        <span class="name ${l.hidden ? "dim" : ""} ${this._layers[i + 1]?.clip_to_below && this._layers[i + 1]?.parent === l.parent ? "clip-base" : ""}"
          title=${this._layers[i + 1]?.clip_to_below && this._layers[i + 1]?.parent === l.parent ? "Clipping mask: the layers above with ↳ show only inside this one" : ""}>${l.name ?? l.card?.type ?? l.shape?.type ?? (l.picture ? "Picture" : l.text ? l.text.content.slice(0, 24) : l.adjust ? ADJUST_DEFAULTS[l.adjust.type]?.label : "Layer")}</span>
        ${l.share ? html`<button class="icon" title="Shared space options" @click=${(e: Event) => { e.stopPropagation(); this._select(i); this._openModal({ kind: "share", index: i }); }}>⚙</button>` : nothing}
        ${l.group ? html`<span class="group-tag" title="Group">${l.group}</span>` : nothing}
        ${box || l.adjust
          ? html`<span class="icon"></span>`
          : html`<button class="icon clip-btn ${l.clip_to_below ? "on" : ""}" ?disabled=${!l.clip_to_below && this._clipBase(i) < 0}
              title=${l.clip_to_below ? "Release clipping mask (Alt+click the row)" : this._clipBase(i) >= 0 ? `Clip to ${this._layers[this._clipBase(i)].name ?? "the layer below"} (Alt+click the row)` : "Nothing below to clip to"}
              @click=${(e: Event) => { e.stopPropagation(); this._toggleClip(i); }}>⬎</button>`}
        <button class="icon ${l.hidden ? "off" : ""}" title=${l.hidden ? "Show" : "Hide"}
          @click=${(e: Event) => { e.stopPropagation(); this._patchLayer(i, { hidden: l.hidden ? undefined : true }); }}>
          ${l.hidden ? "◌" : "◉"}
        </button>
        <button class="icon ${l.locked ? "on" : ""}" title=${l.locked ? "Unlock" : "Lock"}
          @click=${(e: Event) => { e.stopPropagation(); this._patchLayer(i, { locked: l.locked ? undefined : true }); }}>
          ${l.locked ? "🔒" : "🔓"}
        </button>
        ${box || l.adjust
          ? html`<span class="icon"></span>`
          : html`<button class="icon ${l.lock_scale ? "on" : ""}" title=${l.lock_scale ? "Lock scale is on: resizing zooms the card. Click to turn off" : "Lock scale: resizing zooms the card like a picture"}
              @click=${(e: Event) => { e.stopPropagation(); this._toggleLockScale(i); }}>
              ${l.lock_scale ? "⤡" : "↔"}
            </button>`}
      </div>
      ${box && !collapsed ? [...kids].reverse().map((k) => this._renderRow(k, depth + 1, tree)) : nothing}`;
  }

  private _addMenuItems(): TemplateResult {
    const close = () => (this._addMenu = false);
    return html`<div class="fx-menu add-menu">
      <button @click=${() => { close(); this._openModal({ kind: "add", index: -1 }); }}>🃏 Card…</button>
      <button title="Ready-made designs you point at your own entities" @click=${() => { close(); this._openGallery(); }}>✨ Starter design…</button>
      <button @click=${() => { close(); this._addSpecial("picture"); }}>🖼 Picture</button>
      <button title="A photo of the room with a light on, that fades in as the light turns on" @click=${() => { close(); this._addSpecial("lighton"); }}>💡 Light-on photo</button>
      <button title="A video: file, YouTube, a camera or a WebRTC stream" @click=${() => { close(); this._addSpecial("video"); }}>🎬 Video</button>
      <button title="A slider drawn by the card that changes an entity: brightness, volume, position…" @click=${() => { close(); this._addSpecial("control", undefined, "slider"); }}>🎚 Slider</button>
      <button title="A round knob (arc) that changes an entity" @click=${() => { close(); this._addSpecial("control", undefined, "knob"); }}>◔ Knob</button>
      <button title="An on/off switch drawn by the card" @click=${() => { close(); this._addSpecial("control", undefined, "toggle"); }}>⏻ Toggle</button>
      <button title="A button that toggles, runs a scene or script, or does any action" @click=${() => { close(); this._addSpecial("control", undefined, "button"); }}>🔘 Button</button>
      <button title="− value + for thermostats, volume and numbers" @click=${() => { close(); this._addSpecial("control", undefined, "stepper"); }}>± Stepper</button>
      <button title="Pick one option: modes, presets, sources, input selects" @click=${() => { close(); this._addSpecial("control", undefined, "select"); }}>☰ Choice</button>
      <button title="Shows a value: temperature, battery, power…" @click=${() => { close(); this._addSpecial("control", undefined, "gauge"); }}>◕ Gauge</button>
      <button @click=${() => { close(); this._addSpecial("text"); }}>T Text</button>
      ${(Object.keys(SHAPES) as ShapeConfig["type"][]).map((t) => html`<button @click=${() => { close(); this._addShape(t); }}>◆ ${SHAPES[t]}</button>`)}
      <button @click=${() => { close(); this._addShape("rectangle", true); }}>◆ Gradient</button>
      ${Object.entries(ADJUST_DEFAULTS).map(([k, d]) => html`<button @click=${() => { close(); this._addSpecial("adjust", k as AdjustConfig["type"]); }}>◐ ${d.label}</button>`)}
      <button @click=${() => { close(); this._addSpecial("folder"); }}>📁 Folder</button>
    </div>`;
  }

  /** Adds a text, picture or adjustment layer, or an empty folder. */
  private _addSpecial(kind: "text" | "adjust" | "folder" | "picture" | "lighton" | "video" | "control", adjust?: AdjustConfig["type"], control?: ControlConfig["type"]): void {
    if (this._multi.length) this._setMulti([]);
    const ls = this._layers;
    let layer: LayerConfig;
    if (kind === "text") layer = { name: "Text", text: { content: "Hello", size: 32, weight: 500 }, x: 10, y: 10, width: 40, height: 15 };
    else if (kind === "folder") layer = { name: `Folder ${ls.filter((l) => l.folder).length + 1}`, id: newId("folder"), folder: {} };
    else if (kind === "picture") layer = { name: "Picture", picture: { url: "", fit: "contain" }, x: 30, y: 25, width: 40, height: 50 };
    else if (kind === "control") {
      const t = control ?? "slider";
      const ids = this._entityIds();
      const first = (re: RegExp) => ids.find((id) => re.test(id));
      const ent =
        t === "gauge" ? first(/^sensor\./) ?? ""
        : t === "select" ? first(/^(input_select|select)\./) ?? first(/^(climate|media_player)\./) ?? ""
        : t === "stepper" ? first(/^(climate|input_number|number|media_player)\./) ?? first(/^light\./) ?? ""
        : t === "button" ? first(/^(scene|script|light|switch)\./) ?? ""
        : first(/^light\./) ?? first(/^(fan|cover|media_player|input_number|switch)\./) ?? "";
      const size: Record<string, [number, string]> = { knob: [18, "30%"], toggle: [10, "9%"], button: [16, "14%"], stepper: [24, "10%"], select: [44, "10%"], gauge: [30, "10%"], slider: [40, "8%"] };
      const names: Record<string, string> = { knob: "Knob", toggle: "Toggle", button: "Button", stepper: "Stepper", select: "Choice", gauge: "Gauge", slider: "Slider" };
      layer = { name: names[t], control: { type: t, entity: ent }, x: 30, y: 40, width: size[t][0], height: size[t][1] };
    } else if (kind === "video") layer = { name: "Video", video: { source: "url", url: "", fit: "cover" }, x: 25, y: 20, width: 50, height: 50 };
    else if (kind === "lighton")
      layer = { name: "Light on", picture: { url: "", fit: "cover", fade_with: this._entityIds().find((id) => id.startsWith("light.")) ?? "" }, x: 0, y: 0, width: 100, height: 100, interactive: false };
    else layer = { name: ADJUST_DEFAULTS[adjust!].label, adjust: { type: adjust!, amount: ADJUST_DEFAULTS[adjust!].amount, ...(adjust === "colorize" ? { color: "#ff9800" } : {}) }, x: 0, y: 0, width: 100, height: 100 };
    const sel = ls[this._selected];
    // New layers go into the folder that is selected, or that the selected layer is in.
    const p = sel?.folder ? sel.id : sel?.parent && ls[containers(ls).get(sel.parent) ?? -1]?.folder ? sel.parent : undefined;
    if (p && kind !== "folder") layer.parent = p;
    const layers = [...ls, layer];
    this._setLayers(layers);
    this._select(layers.length - 1);
    this._panel = kind === "folder" ? "settings" : "shape";
  }

  private _renderLayersPanel(): TemplateResult {
    const n = this._layers.length;
    const sel = this._selected;
    const tree = layerTree(this._layers);
    return html`
      <div class="panel layers">
        <div class="panel-title">Layers <span class="muted">top first</span>${this._popped("layers") ? nothing : this._popBtn("layers")}</div>
        <div class="list">
          ${[...tree.top].reverse().map((i) => this._renderRow(i, 0, tree))}
          ${n === 0 ? html`<div class="muted empty">No layers yet. <button class="link" @click=${() => this._openGallery()}>✨ Start from a design</button></div>` : nothing}
        </div>
        <div class="actions">
          <button @click=${() => (this._addMenu = !this._addMenu)}>+ Add</button>
          <button ?disabled=${sel < 0} @click=${() => this._duplicate(sel)}>Duplicate</button>
          <button ?disabled=${sel < 0 || sel >= n - 1} @click=${() => this._move(sel, sel + 1)} title="Bring forward">↑</button>
          <button ?disabled=${sel <= 0} @click=${() => this._move(sel, sel - 1)} title="Send backward">↓</button>
          <button class="danger" ?disabled=${sel < 0} @click=${() => this._delete(sel)}>Delete</button>
        </div>
        ${this._addMenu ? this._addMenuItems() : nothing}
        <div class="actions">
          <button ?disabled=${sel < 0} title="Copy the selected layers (Ctrl+C)" @click=${() => this._copyLayers()}>Copy</button>
          <button title="Paste copied layers on top (Ctrl+V)" @click=${() => this._pasteLayers()}>Paste</button>
          ${this._note ? html`<span class="muted note">${this._note}</span>` : nothing}
        </div>
        ${this._renderArrange()}
        <div class="muted small-hint">Shift or Ctrl click to select several. Alt+click on the canvas picks the layer underneath; right-click lists every layer under the pointer. Locked layers let clicks through. Drag a layer onto a folder to put it inside.</div>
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

  /** The selected layer's tabs: its own content (card, text, shape…) and its layer settings. */
  private _layerTabs(): { key: "content" | "settings"; label: string; body: () => TemplateResult }[] {
    const i = this._selected;
    const raw = this._layers[i];
    if (!raw) return [];
    // While a device layout is being edited, position and size show that layout's values.
    const l = inLayout(raw, bus().layout || undefined);
    if (l.folder) return [{ key: "settings", label: "Folder", body: () => this._renderFolderSettings(i, l) }];
    if (l.share)
      return [{
        key: "settings",
        label: "Shared space",
        body: () => html`<div class="section"><button class="primary-btn" @click=${() => this._openModal({ kind: "share", index: i })}>⚙ Shared space options…</button>
          <div class="muted">${(layerTree(this._layers).kids.get(i) ?? []).length} layers share this space.</div></div>
          ${this._renderSettings(i, l)}`,
      }];
    const settings = { key: "settings" as const, label: "Layer", body: () => this._renderSettings(i, l) };
    const content = l.control
      ? { label: "Control", body: () => this._renderControlEditor(i, l) }
      : l.video
      ? { label: "Video", body: () => html`<div class="section">${this._videoFields(l.video!, (v) => this._patchLayer(i, { video: v }), `v${i}`)}</div>` }
      : l.picture
      ? { label: "Picture", body: () => this._renderPictureEditor(i, l) }
      : l.text
        ? { label: "Text", body: () => this._renderTextEditor(i, l) }
        : l.adjust
          ? { label: "Adjustment", body: () => this._renderAdjustEditor(i, l) }
          : l.shape
            ? { label: "Shape", body: () => this._renderShapeEditor(i, l) }
            : { label: "Card", body: () => this._renderCardTab(i, l) };
    const c = { key: "content" as const, ...content };
    return l.shape || !(l.picture || l.text || l.adjust || l.video || l.control) ? [settings, c] : [c, settings];
  }

  /** The selected layer's panel on the right: its tabs that aren't popped out. */
  private _renderLayerPanel(): TemplateResult {
    const tabs = this._layerTabs();
    if (!tabs.length) return this._popped("settings") ? html`${nothing}` : html`<div class="panel settings"><div class="muted">Select a layer on the canvas or in the list.</div></div>`;
    const docked = tabs.filter((t) => !this._popped(t.key));
    if (!docked.length) return html`${nothing}`;
    const contentOn = this._panel === "shape" || this._panel === "card";
    const active = docked.find((t) => (t.key === "content") === contentOn) ?? docked[0];
    const pick = (key: "content" | "settings") => {
      const l = this._layers[this._selected];
      this._panel = key === "settings" ? "settings" : l?.card && !l.shape ? "card" : "shape";
    };
    return html`<div class="panel settings">
      <div class="tabs">
        ${docked.map((t) => html`<button class=${t === active ? "active" : ""} @click=${() => pick(t.key)}>${t.label}</button>`)}
        ${this.workspace ? html`<span class="tab-gap"></span>${this._popBtn(active.key)}` : nothing}
      </div>
      ${active.body()}
    </div>`;
  }

  // ---------- pop-out panels ----------

  /** Layer tab sections that can pop out into their own windows. */
  private static SECTIONS: Record<string, string> = {
    position: "Position and size",
    transform: "Transform",
    motion: "Motion",
    effects: "Effects",
    visibility: "Visibility conditions",
    overrides: "Conditional overrides",
  };

  private _secBody(id: string, i: number, l: LayerConfig): TemplateResult {
    switch (id) {
      case "position":
        return html`<div class="section grid2">
          ${this._lengthField(i, l, "x", "X")}
          ${this._lengthField(i, l, "y", "Y")}
          ${this._lengthField(i, l, "width", "Width")}
          ${this._lengthField(i, l, "height", "Height")}
        </div>`;
      case "transform":
        return l.folder ? this._renderTransform(i, l, true) : this._renderTransform(i, l);
      case "motion":
        return this._renderMotion(i, l);
      case "effects":
        return this._renderEffects(i, l);
      case "visibility":
        return html`<details class="section" ?open=${!!l.visibility?.length || this._popped("sec:visibility")}>
          <summary>Visibility conditions ${l.visibility?.length ? html`<span class="badge">${l.visibility.length}</span>` : nothing}</summary>
          <div class="muted">The layer shows only when all of these pass.</div>
          ${this._conditionsEditor(l.visibility ?? [], (v) => this._patchLayer(i, { visibility: v.length ? v : undefined }))}
        </details>`;
      case "overrides":
        return html`<details class="section" ?open=${!!l.overrides?.length || this._popped("sec:overrides")}>
          <summary>Conditional overrides ${l.overrides?.length ? html`<span class="badge">${l.overrides.length}</span>` : nothing}</summary>
          <div class="muted">When a rule's conditions pass, its settings replace the ones above. For each setting the first matching rule wins.</div>
          ${(l.overrides ?? []).map((o, oi) => this._renderOverride(i, l, o, oi))}
          <button @click=${() => this._patchLayer(i, { overrides: [...(l.overrides ?? []), { conditions: [], set: { opacity: 0.5 } }] })}>+ Add override</button>
        </details>`;
    }
    return html``;
  }

  /** A Layer tab section with its pop-out button, or a note where it was while it is popped out. */
  private _sec(id: string, i: number, l: LayerConfig): TemplateResult {
    const key = `sec:${id}`;
    if (!this.workspace) return this._secBody(id, i, l);
    if (this._popped(key))
      return html`<div class="sec-out">↗ ${LayerCardEditor.SECTIONS[id]} is in its own window
        <button @click=${() => this._dock(key)}>⤡ Pop in</button></div>`;
    return html`<div class="popable">${this._popBtn(key)}${this._secBody(id, i, l)}</div>`;
  }

  private _popped(id: string): boolean {
    return this.workspace && !!this._pops[id];
  }

  private _savePops(): void {
    try {
      localStorage.setItem("layer-card-pops", JSON.stringify(this._pops));
    } catch {
      /* private mode */
    }
  }

  private _popBtn(id: string): TemplateResult {
    return html`<button class="pop-btn" title="Pop out into its own window" @click=${() => {
      const n = Object.keys(this._pops).length;
      this._pops = { ...this._pops, [id]: { x: Math.max(60, window.innerWidth - 900 - n * 30), y: 80 + n * 30, w: 420, h: Math.min(640, window.innerHeight - 140) } };
      this._savePops();
    }}>⤢</button>`;
  }

  private _dock(id: string): void {
    const next = { ...this._pops };
    delete next[id];
    this._pops = next;
    this._savePops();
  }

  /** A floating window for a popped-out panel: drag it by its title, resize it from its corner. */
  private _float(id: string, title: string, body: TemplateResult): TemplateResult {
    const p = this._pops[id];
    const drag = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button")) return;
      e.preventDefault();
      const win = (e.currentTarget as HTMLElement).parentElement as HTMLElement;
      const sx = e.clientX - p.x;
      const sy = e.clientY - p.y;
      const move = (m: PointerEvent) => {
        p.x = Math.min(window.innerWidth - 80, Math.max(-p.w + 80, m.clientX - sx));
        p.y = Math.min(window.innerHeight - 30, Math.max(0, m.clientY - sy));
        win.style.left = `${p.x}px`;
        win.style.top = `${p.y}px`;
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        this._savePops();
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    };
    return html`<div class="float" data-pop=${id} style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;z-index:${this._popTop === id ? 51 : 50}"
      @pointerdown=${() => this._popTop !== id && (this._popTop = id)}
      @pointerup=${(e: PointerEvent) => {
        const el = e.currentTarget as HTMLElement;
        if (el.offsetWidth !== p.w || el.offsetHeight !== p.h) {
          p.w = el.offsetWidth;
          p.h = el.offsetHeight;
          this._savePops();
        }
      }}>
      <div class="float-bar" @pointerdown=${drag}>
        <span class="float-title">${title}</span>
        <button title="Put it back in the side panel" @click=${() => this._dock(id)}>⤡ Pop in</button>
      </div>
      <div class="float-body">${body}</div>
    </div>`;
  }

  private _renderFloats(): TemplateResult[] {
    if (!this.workspace) return [];
    const out: TemplateResult[] = [];
    if (this._pops.canvas) out.push(this._float("canvas", "Card", this._renderCanvasUnit()));
    if (this._pops.layers) out.push(this._float("layers", "Layers", this._renderLayersPanel()));
    const sel = this._layers[this._selected];
    for (const id of Object.keys(LayerCardEditor.SECTIONS)) {
      const key = `sec:${id}`;
      if (!this._pops[key]) continue;
      const title = `${LayerCardEditor.SECTIONS[id]}${sel?.name ? `: ${sel.name}` : ""}`;
      out.push(this._float(key, title, sel
        ? this._secBody(id, this._selected, inLayout(sel, bus().layout || undefined))
        : html`<div class="muted">Select a layer on the canvas or in the list.</div>`));
    }
    const tabs = this._layerTabs();
    for (const key of ["content", "settings"] as const) {
      if (!this._pops[key]) continue;
      const t = tabs.find((x) => x.key === key);
      const name = this._layers[this._selected]?.name;
      out.push(this._float(key, t ? `${t.label}${name ? `: ${name}` : ""}` : key === "content" ? "Layer content" : "Layer settings",
        t ? t.body() : html`<div class="muted">${tabs.length ? "This layer has nothing here." : "Select a layer on the canvas or in the list."}</div>`));
    }
    return out;
  }

  /** Uploads a picture to Home Assistant (Settings → Media isn't needed) and returns the address it is served at. */
  private async _upload(file: File): Promise<string> {
    const h = this._hass as unknown as { fetchWithAuth?: (path: string, init?: RequestInit) => Promise<Response> } | undefined;
    if (!h?.fetchWithAuth) throw new Error("Uploading needs Home Assistant");
    const body = new FormData();
    body.append("file", file);
    const r = await h.fetchWithAuth("/api/image/upload", { method: "POST", body });
    if (!r.ok) throw new Error(r.status === 413 ? "That picture is too big" : `Upload failed (${r.status})`);
    const { id } = (await r.json()) as { id: string };
    return `/api/image/serve/${id}/original`;
  }

  private _uploading = "";
  private _uploadError?: { key: string; text: string };
  private _picEntity?: { key: string; entity: string };

  /** A picture address with an Upload button next to it. */
  private _pictureField(label: string, url: string, placeholder: string, set: (url: string) => void): TemplateResult {
    const key = label + placeholder;
    const pick = (e: Event) => {
      const input = e.target as HTMLInputElement;
      const file = input.files?.[0];
      input.value = "";
      if (!file) return;
      this._uploading = key;
      this._uploadError = undefined;
      this.requestUpdate();
      this._upload(file)
        .then((u) => set(u))
        .catch((err: Error) => (this._uploadError = { key, text: err.message }))
        .finally(() => {
          this._uploading = "";
          this.requestUpdate();
        });
    };
    return html`<div class="pic-field">
      <label>${label} <input type="text" .value=${url} placeholder=${placeholder}
        @change=${(e: Event) => set((e.target as HTMLInputElement).value.trim())} /></label>
      <label class="upload-btn" title="Upload a picture from this device to Home Assistant">
        ${this._uploading === key ? "Uploading…" : "⤒ Upload"}
        <input type="file" accept="image/*" hidden @change=${pick} />
      </label>
      <button class="upload-btn" title="Use a picture from an entity, like album art" @click=${() => {
        this._picEntity = this._picEntity?.key === key ? undefined : { key, entity: /\{\{\s*([\w]+\.[\w]+)/.exec(url)?.[1] ?? "" };
      }}>◉ From entity</button>
    </div>${this._uploadError?.key === key ? html`<div class="upload-error">${this._uploadError.text}</div>` : nothing}
    ${this._picEntity?.key === key ? this._picEntityPicker(url, set) : nothing}
    ${url.includes("{{") ? html`<div class="muted">Now: ${renderTemplate(url, this._hass) || "(no picture right now)"}</div>` : nothing}`;
  }

  /** Entity + value picker that sets a picture URL to a live value, such as a media player's entity_picture. */
  private _picEntityPicker(url: string, set: (url: string) => void): TemplateResult {
    const pe = this._picEntity!;
    const attr = /\{\{\s*[\w]+\.[\w]+\.(\w+)/.exec(url)?.[1] ?? "";
    const opts = valueOptions(this._hass, pe.entity);
    return html`<div class="pic-entity">
      ${this._entityField("Entity", pe.entity, (id) => {
        this._picEntity = { ...pe, entity: id };
        const st = this._hass?.states?.[id];
        if (st && "entity_picture" in (st.attributes ?? {})) set(`{{ ${id}.entity_picture }}`);
        else this.requestUpdate();
      }, undefined, "media_player.living_room")}
      <label>Value <select ?disabled=${!pe.entity} @change=${(e: Event) => {
        const a = (e.target as HTMLSelectElement).value;
        set(`{{ ${pe.entity}${a ? `.${a}` : ""} }}`);
      }}>
        <option value="" disabled ?selected=${!url.includes("{{")}>Pick the value that holds the picture…</option>
        ${opts.map(([k, t]) => html`<option value=${k} ?selected=${url.includes("{{") && attr === k && k !== ""}>${t}</option>`)}
      </select></label>
      <div class="muted">Album art is usually <b>entity_picture</b>. The picture changes when the value does.</div>
    </div>`;
  }

  private _renderControlEditor(i: number, l: LayerConfig): TemplateResult {
    const c = l.control!;
    const set = (p: Partial<ControlConfig>) => {
      const next: Record<string, unknown> = { ...c, ...p };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      this._patchLayer(i, { control: next as unknown as ControlConfig });
    };
    const st = this._hass?.states?.[c.entity];
    const t = controlTarget(c, st, () => undefined);
    const ty = c.type;
    const okDomains =
      ty === "button" ? ["light", "switch", "fan", "cover", "media_player", "input_boolean", "lock", "automation", "script", "scene", "button", "input_button", "siren", "humidifier", "climate", "vacuum"]
      : ty === "select" ? ["input_select", "select", "climate", "fan", "media_player", "light", "humidifier", "water_heater"]
      : ty === "gauge" ? ["sensor", "counter", "input_number", "number", "light", "fan", "cover", "media_player", "climate", "water_heater"]
      : ["light", "fan", "cover", "media_player", "climate", "water_heater", "input_number", "number", "switch", "input_boolean", "lock", "automation", "script", "siren", "humidifier"];
    const styles = CONTROL_STYLES[ty] ?? [];
    const valued = ty === "slider" || ty === "knob" || ty === "stepper" || ty === "gauge";
    const ch = ty === "select" ? controlChoices(c, st, () => undefined) : undefined;
    const a = c.action;
    const setAction = (patch: Partial<ActionConfig> | undefined) => {
      if (!patch) return set({ action: undefined });
      const next: Record<string, unknown> = { ...(a ?? {}), ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      set({ action: next as unknown as ActionConfig });
    };
    return html`<div class="section">
      <div class="grid2">
        <label>Kind <select @change=${(e: Event) => set({ type: (e.target as HTMLSelectElement).value as ControlConfig["type"], style: undefined })}>
          ${[["slider", "Slider"], ["knob", "Knob (arc)"], ["toggle", "Toggle"], ["button", "Button"], ["stepper", "Stepper (− +)"], ["select", "Choice"], ["gauge", "Gauge (shows a value)"]].map(
            ([k, n]) => html`<option value=${k} ?selected=${ty === k}>${n}</option>`,
          )}
        </select></label>
        <label>Style <select @change=${(e: Event) => {
          const v = (e.target as HTMLSelectElement).value;
          set({ style: v === styles[0]?.[0] ? undefined : v });
        }}>
          ${styles.map(([k, n]) => html`<option value=${k} ?selected=${(c.style ?? styles[0]?.[0]) === k}>${n}</option>`)}
        </select></label>
      </div>
      ${this._entityField(ty === "button" ? "Entity (optional with an action)" : "Entity", c.entity, (id) => set({ entity: id }), okDomains,
        ty === "gauge" ? "sensor.lounge_temperature" : ty === "select" ? "input_select.mode" : "light.lounge")}
      ${t && valued
        ? html`<div class="muted">${ty === "gauge" ? "Shows" : "Changes"} ${{ light: "brightness", fan: "speed", cover: "position", media_player: "volume", climate: "target temperature", water_heater: "temperature", input_number: "the number", number: "the number", sensor: "the reading", counter: "the count" }[c.entity.split(".")[0]] ?? "on and off"} · now ${Math.round(t.value * 10) / 10}${t.unit} (${t.min} to ${t.max})</div>`
        : nothing}
      ${ty !== "select"
        ? html`${this._iconField(c.icon, (v) => set({ icon: v || undefined }))}
            <label class="check"><input type="checkbox" .checked=${!!c.icon_only}
              @change=${(e: Event) => set({ icon_only: (e.target as HTMLInputElement).checked || undefined })} />
              Icon only (no words or numbers)</label>
            ${c.icon_only && !c.icon ? html`<div class="muted">Pick an icon above to show in their place.</div>` : nothing}`
        : nothing}
      ${ty === "button"
        ? html`<div class="grid2">
            <label>Text <input type="text" .value=${c.text ?? ""} placeholder=${st ? String(st.attributes?.friendly_name ?? "") : "Goodnight"}
              @change=${(e: Event) => set({ text: (e.target as HTMLInputElement).value })} /></label>
          </div>
          ${this._actionWhere("When tapped", a, (v) => set({ action: v }))}
          ${a?.action === "layer-card"
            ? this._localActionEditor(a, (v) => set({ action: v }))
            : haSelectorReady() && this._hass
            ? this._haAction("When tapped", a, (v) => set({ action: v }), "Leave empty for the default: toggle, run the scene or script, or press.")
            : html`<label>When tapped <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            setAction(v === "default" ? undefined : { action: v as ActionConfig["action"] });
          }}>
            ${[["default", "Default: toggle, run the scene or script, or press"], ["toggle", "Toggle"], ["more-info", "Show more info"], ["navigate", "Go to a view"], ["url", "Open a web address"], ["perform-action", "Run an action or script"], ["assist", "Open Assist"]].map(
              ([v, n]) => html`<option value=${v} ?selected=${(a?.action ?? "default") === v}>${n}</option>`,
            )}
          </select></label>
          ${a?.action === "navigate" ? html`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${a.navigation_path ?? ""} @change=${(e: Event) => setAction({ navigation_path: (e.target as HTMLInputElement).value.trim() })} /></label>` : nothing}
          ${a?.action === "url" ? html`<label>Web address <input type="text" placeholder="https://…" .value=${a.url_path ?? ""} @change=${(e: Event) => setAction({ url_path: (e.target as HTMLInputElement).value.trim() })} /></label>` : nothing}
          ${a?.action === "perform-action" || a?.action === "call-service" ? this._actionPicker(a, setAction, c.entity) : nothing}`}`
        : nothing}
      ${ty === "select" && ch
        ? html`<div class="muted">Options: ${ch.options.length ? ch.options.join(", ") : "none (this kind of entity has nothing to pick)"}</div>
            <label>Only show <input type="text" .value=${(c.options ?? []).join(", ")} placeholder="all of them, or a list like heat, cool, off"
              @change=${(e: Event) => {
                const v = (e.target as HTMLInputElement).value.split(",").map((x) => x.trim()).filter(Boolean);
                set({ options: v.length ? v : undefined });
              }} /></label>`
        : nothing}
      ${ty === "slider" || (ty === "gauge" && (c.style ?? "bar") === "bar")
        ? html`<label class="check"><input type="checkbox" .checked=${!!c.vertical} @change=${(e: Event) => set({ vertical: (e.target as HTMLInputElement).checked || undefined })} /> Up and down</label>`
        : nothing}
      ${ty === "knob" && !["ring", "dial"].includes(c.style ?? "")
        ? html`${this._range("Arc starts at", Number(c.start_angle ?? 225), 0, 360, 1, "°", (n) => set({ start_angle: n === 225 ? undefined : n }))}
            ${this._range("Arc length", Number(c.sweep ?? 270), 30, 360, 1, "°", (n) => set({ sweep: n === 270 ? undefined : n }))}`
        : nothing}
      ${ty === "slider" || ty === "knob" || (ty === "gauge" && ["ring", "speedometer"].includes(c.style ?? ""))
        ? this._range("Thickness", Number(c.thickness ?? (ty === "knob" ? 10 : c.style === "pill" ? 40 : 8)), 2, 60, 1, "px", (n) => set({ thickness: n }))
        : nothing}
      ${ty === "slider" || ty === "knob" || ty === "gauge"
        ? html`<label class="check"><input type="checkbox" .checked=${ty === "slider" ? !!c.label : c.label !== false}
            @change=${(e: Event) => set({ label: ty === "slider" ? (e.target as HTMLInputElement).checked || undefined : (e.target as HTMLInputElement).checked ? undefined : false })} /> Show the value</label>`
        : nothing}
      ${this._colorField(ty === "toggle" || ty === "button" ? "On colour" : ty === "select" ? "Picked colour" : "Fill colour", c.color, (v) => set({ color: v }))}
      ${this._colorField(ty === "toggle" || ty === "button" ? "Off colour" : ty === "select" || ty === "stepper" ? "Background" : "Track colour", c.track, (v) => set({ track: v }))}
      ${ty === "slider" || ty === "knob" || ty === "toggle" ? this._colorField(ty === "knob" && c.style === "dial" ? "Face colour" : "Handle colour", c.thumb, (v) => set({ thumb: v })) : nothing}
      ${valued && st && (ty === "gauge" || /^(input_number|number|climate|water_heater)\./.test(c.entity))
        ? html`<div class="grid2">
            <label>Lowest <input type="number" .value=${c.min === undefined ? "" : String(c.min)} placeholder=${String(t?.min ?? "")}
              @change=${(e: Event) => set({ min: (e.target as HTMLInputElement).value === "" ? undefined : Number((e.target as HTMLInputElement).value) })} /></label>
            <label>Highest <input type="number" .value=${c.max === undefined ? "" : String(c.max)} placeholder=${String(t?.max ?? "")}
              @change=${(e: Event) => set({ max: (e.target as HTMLInputElement).value === "" ? undefined : Number((e.target as HTMLInputElement).value) })} /></label>
          </div>`
        : nothing}
      ${ty === "stepper"
        ? html`<label>Step <input type="number" .value=${c.step === undefined ? "" : String(c.step)} placeholder=${String(t?.step ?? 1)}
            @change=${(e: Event) => set({ step: (e.target as HTMLInputElement).value === "" ? undefined : Number((e.target as HTMLInputElement).value) })} /></label>`
        : nothing}
      <div class="muted">Drawn by the card, so it matches your design: give it effects, rotate it, or clip a picture to it. It works on the dashboard; while editing, dragging moves the layer.</div>
    </div>`;
  }

  /** Uploads a video into Home Assistant's media (Media → My media) and returns its media-source address. */
  private async _uploadVideo(file: File): Promise<string> {
    const h = this._hass as unknown as { fetchWithAuth?: (path: string, init?: RequestInit) => Promise<Response> } | undefined;
    if (!h?.fetchWithAuth) throw new Error("Uploading needs Home Assistant");
    const body = new FormData();
    body.append("media_content_id", "media-source://media_source/local/.");
    body.append("file", file);
    const r = await h.fetchWithAuth("/api/media_source/local_source/upload", { method: "POST", body });
    if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? "Only admins can upload media" : r.status === 413 ? "That video is too big" : `Upload failed (${r.status})`);
    const { media_content_id } = (await r.json()) as { media_content_id: string };
    return media_content_id;
  }

  /** Settings for a video: the video layer's and video backgrounds'. */
  private _videoFields(v: VideoConfig, set: (v: VideoConfig) => void, key: string): TemplateResult {
    const kind = videoKind(v);
    const put = (p: Partial<VideoConfig>) => {
      const next: Record<string, unknown> = { ...v, ...p };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      set(next as VideoConfig);
    };
    const pick = (e: Event) => {
      const input = e.target as HTMLInputElement;
      const file = input.files?.[0];
      input.value = "";
      if (!file) return;
      this._uploading = key;
      this._uploadError = undefined;
      this.requestUpdate();
      this._uploadVideo(file)
        .then((id) => put({ source: "url", url: id }))
        .catch((err: Error) => (this._uploadError = { key, text: err.message }))
        .finally(() => {
          this._uploading = "";
          this.requestUpdate();
        });
    };
    const cams = this._entityIds().filter((id) => id.startsWith("camera."));
    return html`
      <label>Video from <select @change=${(e: Event) => put({ source: (e.target as HTMLSelectElement).value as VideoConfig["source"], url: undefined, entity: undefined })}>
        ${[["url", "A file or link (mp4, webm)"], ["youtube", "YouTube"], ["camera", "A camera in Home Assistant (RTSP too)"], ["webrtc", "A WebRTC / go2rtc stream"]].map(
          ([k, t]) => html`<option value=${k} ?selected=${kind === k}>${t}</option>`,
        )}
      </select></label>
      ${kind === "camera"
        ? html`${haSelector(this._hass, entitySelector(["camera"]), v.entity || undefined, (id) => put({ entity: typeof id === "string" ? id : undefined }), {
              label: "Camera",
              fallback: () => html`<label>Camera <select @change=${(e: Event) => put({ entity: (e.target as HTMLSelectElement).value })}>
              <option value="" ?selected=${!v.entity}>Pick a camera…</option>
              ${cams.map((id) => html`<option value=${id} ?selected=${v.entity === id}>${(this._hass?.states?.[id]?.attributes?.friendly_name as string) ?? id}</option>`)}
            </select></label>`,
            })}
            <div class="muted">Uses Home Assistant's own live stream for the camera. RTSP cameras work this way: add them to Home Assistant (or go2rtc) first, since browsers can't play rtsp:// links.</div>`
        : html`<div class="pic-field">
            <label>${kind === "youtube" ? "YouTube link" : kind === "webrtc" ? "Stream name or page address" : "Video address"}
              <input type="text" .value=${v.url ?? ""} placeholder=${kind === "youtube" ? "https://youtu.be/…" : kind === "webrtc" ? "driveway, or http://go2rtc:1984/stream.html?src=front" : "/local/clip.mp4, https://… or {{ sensor.x.url }}"}
                @change=${(e: Event) => put({ url: (e.target as HTMLInputElement).value.trim() })} /></label>
            ${kind === "url"
              ? html`<label class="upload-btn" title="Upload a video into Home Assistant's media (Media → My media)">
                  ${this._uploading === key ? "Uploading…" : "⤒ Upload"}<input type="file" accept="video/*" hidden @change=${pick} /></label>`
              : nothing}
          </div>
          ${this._uploadError?.key === key ? html`<div class="upload-error">${this._uploadError.text}</div>` : nothing}
          ${kind === "url" ? html`<div class="muted">Transparent webm videos keep their see-through parts. {{ }} values work, like a picture's address.</div>` : nothing}
          ${kind === "webrtc"
            ? html`<div class="muted">A go2rtc stream name (like driveway) plays through the WebRTC Camera card (HACS), straight into the page: the fastest way. A page address plays in a frame.</div>
                ${isStreamName(v.url ?? "")
                  ? html`<label>Connect with <select @change=${(e: Event) => put({ mode: (e.target as HTMLSelectElement).value || undefined })}>
                      ${[["", "Best available (WebRTC, then MSE…)"], ["webrtc", "WebRTC (lowest delay)"], ["mse", "MSE (steady, light)"], ["hls", "HLS (works everywhere, slower)"], ["mjpeg", "MJPEG (pictures)"]].map(
                        ([k, t]) => html`<option value=${k} ?selected=${(v.mode ?? "") === k}>${t}</option>`)}
                    </select></label>`
                  : nothing}`
            : nothing}
          ${kind === "youtube" ? html`<div class="muted">Plays muted unless Sound is on (browsers only autoplay muted video). YouTube plays in a frame, so effects that need the video's own pixels (green screen) don't apply.</div>` : nothing}`}
      <div class="grid2">
        ${kind === "url" || kind === "youtube"
          ? html`<label class="check"><input type="checkbox" .checked=${v.loop !== false} @change=${(e: Event) => put({ loop: (e.target as HTMLInputElement).checked ? undefined : false })} /> Loop</label>`
          : nothing}
        ${kind !== "webrtc" || isStreamName(v.url ?? "")
          ? html`<label class="check"><input type="checkbox" .checked=${!!v.sound} @change=${(e: Event) => put({ sound: (e.target as HTMLInputElement).checked || undefined })} /> Sound</label>`
          : nothing}
        <label class="check"><input type="checkbox" .checked=${!!v.controls} @change=${(e: Event) => put({ controls: (e.target as HTMLInputElement).checked || undefined })} /> Show controls</label>
        ${kind === "camera" || kind === "webrtc"
          ? html`<label class="check" title="Off: the stream stops 5 seconds after the layer hides and starts again when it shows"><input type="checkbox" .checked=${!!v.keep_streaming}
              @change=${(e: Event) => put({ keep_streaming: (e.target as HTMLInputElement).checked || undefined })} /> Keep streaming while hidden</label>`
          : nothing}
        ${kind === "url"
          ? html`<label class="check"><input type="checkbox" .checked=${v.tap === "toggle"} @change=${(e: Event) => put({ tap: (e.target as HTMLInputElement).checked ? "toggle" : undefined })} /> Tap to play or pause</label>`
          : nothing}
      </div>
      <div class="grid2">
        <label>Fit <select @change=${(e: Event) => put({ fit: (e.target as HTMLSelectElement).value as "cover" })}>
          ${[["cover", "Fill (crop)"], ["contain", "Whole video"], ["stretch", "Stretch"]].map(([k, t]) => html`<option value=${k} ?selected=${(v.fit ?? "cover") === k}>${t}</option>`)}
        </select></label>
        ${kind === "url"
          ? html`<label>Speed <select @change=${(e: Event) => put({ speed: Number((e.target as HTMLSelectElement).value) === 1 ? undefined : Number((e.target as HTMLSelectElement).value) })}>
              ${[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map((n) => html`<option value=${n} ?selected=${(v.speed ?? 1) === n}>${n}×</option>`)}
            </select></label>`
          : nothing}
      </div>
      ${kind === "url" || kind === "youtube"
        ? html`<div class="grid2">
            <label>Start at (s) <input type="number" min="0" step="0.1" .value=${v.start ? String(v.start) : ""} placeholder="0"
              @change=${(e: Event) => put({ start: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
            <label>Stop at (s) <input type="number" min="0" step="0.1" .value=${v.end ? String(v.end) : ""} placeholder="the end"
              @change=${(e: Event) => put({ end: Number((e.target as HTMLInputElement).value) || undefined })} /></label>
          </div>`
        : nothing}
      ${kind === "url" ? this._pictureField("Poster (shows before it plays)", v.poster ?? "", "optional", (u) => put({ poster: u || undefined })) : nothing}
      ${kind === "url" || kind === "camera"
        ? html`<div class="grid2">
            <label>Green screen <select @change=${(e: Event) => {
              const c = (e.target as HTMLSelectElement).value as "green" | "none";
              put({ chroma: c === "none" ? undefined : { ...(v.chroma ?? {}), color: c } });
            }}>
              ${[["none", "Off"], ["green", "Remove green"], ["blue", "Remove blue"], ["red", "Remove red"]].map(([k, t]) => html`<option value=${k} ?selected=${(v.chroma?.color ?? "none") === k}>${t}</option>`)}
            </select></label>
            ${v.chroma?.color ? this._range("Strength", Number(v.chroma.strength ?? 4), 1, 12, 0.5, "", (n) => put({ chroma: { ...v.chroma, strength: n } })) : html`<span></span>`}
          </div>`
        : nothing}
      <details class="sub" ?open=${!!v.play_when?.length}>
        <summary>Play only when ${v.play_when?.length ? html`<span class="badge">${v.play_when.length}</span>` : nothing}</summary>
        <div class="muted">For example only while the TV is on, or when motion is seen. Otherwise it pauses. Videos also pause while off screen.</div>
        ${this._conditionsEditor(v.play_when ?? [], (w) => put({ play_when: w.length ? w : undefined }))}
      </details>`;
  }

  private _renderPictureEditor(i: number, l: LayerConfig): TemplateResult {
    const pc = l.picture ?? { url: "" };
    const set = (patch: Partial<typeof pc>) => this._patchLayer(i, { picture: { ...pc, ...patch } });
    return html`<div class="section">
      ${this._pictureField("Picture", pc.url, "/local/logo.png or https://…", (url) => set({ url }))}
      <div class="muted">Transparent PNGs, SVGs and GIFs keep their see-through parts, so shadows, glows and strokes follow the picture's outline.</div>
      ${this._entityField("Fade in with", pc.fade_with, (id) => set({ fade_with: id || undefined }),
        ["light", "switch", "fan", "cover", "media_player", "input_boolean", "binary_sensor"], "always shown (or pick a light)")}
      ${pc.fade_with
        ? html`<div class="muted">Light-on photo: take one photo of the room with this light on and one with it off (same spot, same zoom). Use the off photo as the background and this one here. It fades in with the light's brightness.</div>`
        : nothing}
      <div class="grid2">
        <label>Fit <select @change=${(e: Event) => set({ fit: (e.target as HTMLSelectElement).value as "contain" })}>
          ${[["contain", "Whole picture"], ["cover", "Fill (crop)"], ["stretch", "Stretch"]].map(([v, t]) => html`<option value=${v} ?selected=${(pc.fit ?? "contain") === v}>${t}</option>`)}
        </select></label>
        <label>Position <select @change=${(e: Event) => set({ position: (e.target as HTMLSelectElement).value })}>
          ${["center", "top", "bottom", "left", "right", "top left", "top right", "bottom left", "bottom right"].map((v) => html`<option value=${v} ?selected=${(pc.position ?? "center") === v}>${v}</option>`)}
        </select></label>
      </div>
    </div>`;
  }

  private _renderCardTab(i: number, l: LayerConfig): TemplateResult {
    return html`<div class="section">
        <div class="card-type"><b>${l.card?.type}</b></div>
        ${cameraOf(l)
          ? html`<label class="check"><input type="checkbox" .checked=${!!l.live_in_editor}
                @change=${(e: Event) => this._patchLayer(i, { live_in_editor: (e.target as HTMLInputElement).checked || undefined })} />
                Keep live video while editing</label>
              <div class="muted">Camera layers show a still snapshot while you edit and pause when off screen, so editing stays smooth.</div>`
          : nothing}
        <div class="row">
          <button @click=${() => this._openModal({ kind: "change", index: i })}>⇄ Change card…</button>
          <button title="Edit beside a preview at the layer's size" @click=${() => this._openModal({ kind: "card", index: i })}>✎ Big editor with preview…</button>
        </div>
        ${this._popped("content") ? nothing : html`<div class="muted">Short on room? ⤢ pops this out into its own window.</div>`}
      </div>
      ${this._haReady
        ? html`<div class="section card-inline">${this._renderCardEditor(i, l)}</div>
            <details class="section"><summary>Card YAML</summary>
              ${this._yaml(l.card, (v) => v && typeof v === "object" && (v as { type?: string }).type && this._patchLayer(i, { card: v as LayerConfig["card"] }))}
            </details>`
        : html`<div class="section">${this._renderCardEditor(i, l)}</div>`}`;
  }

  private _renderFolderSettings(i: number, l: LayerConfig): TemplateResult {
    const blends = BLEND_MODES;
    return html`<div class="section">
        <label>Folder name <input type="text" .value=${l.name ?? ""}
          @change=${(e: Event) => this._patchLayer(i, { name: (e.target as HTMLInputElement).value || undefined })} /></label>
        <div class="muted">Everything in the folder gets these settings. An adjustment layer in a folder only changes the folder.</div>
      </div>
      <div class="section">
        ${this._range("Opacity", Number(l.opacity ?? 1), 0, 1, 0.01, "", (n) => this._patchLayer(i, { opacity: n === 1 ? undefined : n }))}
        <label>Blend mode
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            this._patchLayer(i, { blend_mode: v === "normal" ? undefined : v });
          }}>${blends.map((b) => html`<option value=${b} ?selected=${(l.blend_mode ?? "normal") === b}>${b.replace("-", " ")}</option>`)}</select>
        </label>
      </div>
      ${this._sec("transform", i, l)}
      ${this._sec("motion", i, l)}
      ${this._sec("effects", i, l)}
      <details class="section" ?open=${!!l.visibility?.length}>
        <summary>Visibility conditions ${l.visibility?.length ? html`<span class="badge">${l.visibility.length}</span>` : nothing}</summary>
        <div class="muted">The whole folder shows only when all of these pass.</div>
        ${this._conditionsEditor(l.visibility ?? [], (v) => this._patchLayer(i, { visibility: v.length ? v : undefined }))}
      </details>`;
  }

  private _renderTextEditor(i: number, l: LayerConfig): TemplateResult {
    const t = l.text!;
    const set = (patch: Partial<NonNullable<LayerConfig["text"]>>) => {
      const next: Record<string, unknown> = { ...t, ...patch };
      for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === "") delete next[k];
      this._patchLayer(i, { text: next as unknown as LayerConfig["text"] });
    };
    return html`<div class="section">
      <layer-card-rte .content=${t.content ?? ""} .hass=${this._hass} .entityIds=${this._entityIds()}
        .baseFont=${t.font} .baseColor=${t.color}
        @content-changed=${(e: CustomEvent<string>) => set({ content: e.detail })}></layer-card-rte>
      <div class="muted">Select text to format it. ＋ Value inserts a live value from an entity; click a value block to change it. Line height and letter spacing below apply to the whole layer.</div>
      ${this._range("Line height", Number(t.line_height ?? 1.2), 0.6, 3, 0.05, "", (n) => set({ line_height: n }))}
      ${this._range("Letter spacing", Number(t.letter_spacing ?? 0), -5, 40, 0.5, "px", (n) => set({ letter_spacing: n || undefined }))}
    </div>`;
  }

  private _renderAdjustEditor(i: number, l: LayerConfig): TemplateResult {
    const a = l.adjust!;
    const d = ADJUST_DEFAULTS[a.type];
    const set = (patch: Partial<AdjustConfig>) => this._patchLayer(i, { adjust: { ...a, ...patch } });
    return html`<div class="section">
      <label>Adjustment <select @change=${(e: Event) => {
        const t = (e.target as HTMLSelectElement).value as AdjustConfig["type"];
        set({ type: t, amount: ADJUST_DEFAULTS[t].amount, color: t === "colorize" ? a.color ?? "#ff9800" : undefined });
      }}>
        ${Object.entries(ADJUST_DEFAULTS).map(([k, v]) => html`<option value=${k} ?selected=${a.type === k}>${v.label}</option>`)}
      </select></label>
      ${d ? this._range(a.type === "colorize" ? "Strength" : "Amount", Number(a.amount ?? d.amount), d.min, d.max, 1, d.unit, (n) => set({ amount: n })) : nothing}
      ${a.type === "colorize" ? this._colorField("Colour", a.color, (v) => set({ color: v ?? "#ff9800" })) : nothing}
      <div class="muted">Changes everything under this layer, inside its box. Put it in a folder to change only that folder.</div>
    </div>`;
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
      ${a && ANIMATIONS[a.type] ? this._renderAnimTuning(i, a) : nothing}
      ${a && ANIMATIONS[a.type]
        ? html`<details class="sub" ?open=${!!a.when?.length}>
            <summary>Play only when ${a.when?.length ? html`<span class="badge">${a.when.length}</span>` : nothing}</summary>
            <div class="muted">For alerts: shake on motion, ring when the doorbell is pressed, glow while the alarm is armed. Empty means always.</div>
            ${this._conditionsEditor(a.when ?? [], (w) => this._patchLayer(i, { animation: { ...a, when: w.length ? w : undefined } }))}
          </details>`
        : nothing}
    </div>`;
  }

  /** Per-loop settings: how far, how big, how fast, when it starts and which way it runs. */
  private _renderAnimTuning(i: number, a: NonNullable<LayerConfig["animation"]>): TemplateResult {
    const def = ANIMATIONS[a.type];
    const p = def.params ?? {};
    const set = (patch: Partial<NonNullable<LayerConfig["animation"]>>) => this._patchLayer(i, { animation: { ...a, ...patch } });
    const val = (k: keyof typeof p) => Number((a as unknown as Record<string, unknown>)[k] ?? p[k]);
    const has = (k: keyof typeof p) => k in p;
    const changed = ["x", "y", "scale", "angle", "fade", "brightness", "glow_size", "glow_color", "delay", "easing", "direction", "repeat"]
      .some((k) => (a as unknown as Record<string, unknown>)[k] !== undefined) || a.duration !== undefined;
    const speed = Number(a.duration ?? def.duration);
    return html`
      ${this._range("Loop length (lower is faster)", speed, 0.1, 20, 0.1, "s", (n) => set({ duration: n }))}
      ${has("x") ? this._range("Sideways distance", val("x"), -100, 100, 1, "%", (n) => set({ x: n })) : nothing}
      ${has("y") ? this._range("Up/down distance (minus is up)", val("y"), -100, 100, 1, "%", (n) => set({ y: n })) : nothing}
      ${has("scale") ? this._range("Size at the peak", Math.round(val("scale") * 100), 10, 300, 1, "%", (n) => set({ scale: n / 100 })) : nothing}
      ${has("angle") ? this._range(a.type === "move" ? "Tilt" : "Swing", val("angle"), a.type === "move" ? -360 : 0, a.type === "move" ? 360 : 90, 1, "°", (n) => set({ angle: n })) : nothing}
      ${has("fade") ? this._range("Faintest opacity", Math.round(val("fade") * 100), 0, 100, 1, "%", (n) => set({ fade: n / 100 })) : nothing}
      ${has("brightness") ? this._range("Brightness at the peak", Math.round(val("brightness") * 100), 100, 400, 5, "%", (n) => set({ brightness: n / 100 })) : nothing}
      ${has("glow_size") ? this._range("Glow size", val("glow_size"), 0, 60, 1, "px", (n) => set({ glow_size: n })) : nothing}
      ${has("glow_color")
        ? html`<label>Glow colour
            <input type="text" .value=${String(a.glow_color ?? p.glow_color)} @change=${(e: Event) => set({ glow_color: (e.target as HTMLInputElement).value || undefined })} />
          </label>`
        : nothing}
      <div class="grid2">
        <label>Movement feel
          <select @change=${(e: Event) => { const v = (e.target as HTMLSelectElement).value; set({ easing: v === "auto" ? undefined : v }); }}>
            ${Object.entries(ANIM_EASINGS).map(([k, t]) => html`<option value=${k} ?selected=${(a.easing ?? "auto") === k}>${t}</option>`)}
          </select>
        </label>
        <label>Direction
          <select @change=${(e: Event) => { const v = (e.target as HTMLSelectElement).value; set({ direction: v === "normal" ? undefined : (v as "reverse" | "alternate") }); }}>
            <option value="normal" ?selected=${!a.direction || a.direction === "normal"}>Forwards</option>
            <option value="reverse" ?selected=${a.direction === "reverse"}>Backwards</option>
            <option value="alternate" ?selected=${a.direction === "alternate"}>Back and forth</option>
          </select>
        </label>
        <label>Start delay
          <span class="pair"><input type="number" min="0" step="0.1" .value=${a.delay ? String(a.delay) : ""} placeholder="0"
            @change=${(e: Event) => { const n = Number((e.target as HTMLInputElement).value); set({ delay: n > 0 ? n : undefined }); }} /><span class="muted">s</span></span>
        </label>
        <label>Repeat
          <span class="pair"><input type="number" min="0" step="1" .value=${a.repeat ? String(a.repeat) : ""} placeholder="forever"
            @change=${(e: Event) => { const n = Math.round(Number((e.target as HTMLInputElement).value)); set({ repeat: n > 0 ? n : undefined }); }} /><span class="muted">times</span></span>
        </label>
      </div>
      ${changed
        ? html`<button @click=${() => this._patchLayer(i, { animation: { type: a.type, ...(a.when ? { when: a.when } : {}) } })}>↺ Reset to default</button>`
        : nothing}`;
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
        ? this._pictureField("Mask picture", m.url ?? "", "/local/mask.png", (url) => setMask({ url: url || undefined }))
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
      ${this._entityField("Entity", b.entity, (id) => set({ entity: id }))}
      ${haSelector(this._hass, { attribute: { entity_id: b.entity } }, b.attribute || undefined, (v) => set({ attribute: (typeof v === "string" && v) || undefined }), {
        label: "Attribute (optional, empty uses the state)",
        fallback: () => html`<label>Attribute (optional) <input type="text" .value=${b.attribute ?? ""} placeholder="state"
        @change=${(e: Event) => set({ attribute: (e.target as HTMLInputElement).value.trim() || undefined })} /></label>`,
      })}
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
          ${open && def
            ? html`<div class="fx-params">${e.type === "gradient_overlay" ? this._gradientEditor(overlayGradient(e), (g) => update(j, { gradient: g })) : nothing}
                ${e.type === "dominant_color"
                  ? html`<div class="muted">Fills the layer with the strongest colour of the picture it shows (album art, a picture, a camera still), like a music player tinted by the album cover. It follows the picture as it changes.</div>`
                  : nothing}
                ${def.params.map((p) => this._fxParam(e, p, (v) => update(j, { [p.key]: v })))}
                ${BLENDABLE.has(e.type) || (OUTER_FX.has(e.type) && !!(l.shape || l.text || l.picture || l.control))
                  ? html`<label>Blend mode <select @change=${(ev: Event) => {
                      const v = (ev.target as HTMLSelectElement).value;
                      update(j, { blend: v === "normal" ? undefined : v });
                    }}>${BLEND_MODES.map((b) => html`<option value=${b} ?selected=${(e.blend ?? "normal") === b}>${b.replace("-", " ")}</option>`)}</select></label>`
                  : nothing}</div>`
            : nothing}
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
    const bgKind = l.background_video ? "video" : l.background_image ? "picture" : l.background_gradient ? "gradient" : bg === "default" || bg === "transparent" ? bg : "custom";
    const bgMode = bg === "default" || bg === "transparent" ? bg : "custom";
    return html`
      <div class="section">
        <label>Name <input type="text" .value=${l.name ?? ""}
          @change=${(e: Event) => this._patchLayer(i, { name: (e.target as HTMLInputElement).value || undefined })} /></label>
        ${this._parentSelect(i, l)}
        ${this._clipField(i, l)}
        ${l.group
          ? html`<label>Group <input type="text" .value=${l.group} @change=${(e: Event) => {
              const v = (e.target as HTMLInputElement).value.trim();
              const old = l.group;
              this._setLayers(this._layers.map((x) => (x.group === old ? clean({ ...x, group: v || undefined }) : x)));
            }} /></label>`
          : nothing}
      </div>
      ${bus().layout
        ? html`<div class="layout-note">Editing the <b>${this._config?.layouts?.find((x) => x.id === bus().layout)?.name ?? bus().layout}</b> layout: position, size, rotation and hiding apply to it only.</div>`
        : nothing}
      ${this._sec("position", i, l)}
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
            const off = { background_gradient: undefined, background_image: undefined, background_video: undefined };
            if (v === "video") this._patchLayer(i, { ...off, background: undefined, background_video: { source: "url", url: "", fit: "cover" } });
            else if (v === "gradient")
              this._patchLayer(i, { ...off, background: undefined, background_gradient: { type: "linear", angle: 180, colors: ["#3b6ee8", "#141e30"] } });
            else if (v === "picture") this._patchLayer(i, { ...off, background: undefined, background_image: { url: "", fit: "cover" } });
            else this._patchLayer(i, { ...off, background: v === "custom" ? "rgba(0,0,0,0.3)" : v === "default" ? undefined : v });
          }}>
            ${[["default", "Card default"], ["transparent", "Transparent"], ["custom", "Colour"], ["gradient", "Gradient"], ["picture", "Picture"], ["video", "Video"]].map(
              ([v, t]) => html`<option value=${v} ?selected=${bgKind === v}>${t}</option>`,
            )}
          </select>
        </label>
        ${bgKind === "video" && l.background_video ? this._videoFields(l.background_video, (v) => this._patchLayer(i, { background_video: v }), `bg${i}`) : nothing}
        ${bgKind === "gradient" && l.background_gradient
          ? this._gradientEditor(l.background_gradient, (g) => this._patchLayer(i, { background_gradient: g }))
          : nothing}
        ${bgKind === "picture" && l.background_image
          ? html`${this._pictureField("Picture", l.background_image.url, "/local/photo.jpg or https://…", (url) => this._patchLayer(i, { background_image: { ...l.background_image!, url } }))}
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
              </div>
              ${this._refreshField(l.background_image, (img) => this._patchLayer(i, { background_image: img }))}`
          : nothing}
        ${bgKind !== "transparent"
          ? this._range("Background opacity", Number(l.background_opacity ?? 1), 0, 1, 0.01, "", (n) => this._patchLayer(i, { background_opacity: n >= 1 ? undefined : n }))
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
      ${l.shape || l.picture || l.video || l.control || l.adjust ? nothing : html`<div class="section">
        ${isBinding(l.color)
          ? this._bindingEditor(i, "color", "Text and icon colour", l.color)
          : html`<div class="with-link">${this._colorField("Text and icon colour", l.color, (v) => this._patchLayer(i, { color: v }))}${this._linkBtn(i, "color")}</div>`}
        <div class="grid2">
          <label>Automatic text colour
            <select @change=${(e: Event) => {
              const v = (e.target as HTMLSelectElement).value;
              this._patchLayer(i, { auto_color: v === "auto" ? true : v === "difference" ? "difference" : undefined });
            }}>
              <option value="off" ?selected=${!l.auto_color}>Off</option>
              <option value="auto" ?selected=${l.auto_color === true}>Light or dark from what's behind</option>
              <option value="difference" ?selected=${l.auto_color === "difference"}>Invert against what's behind</option>
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${!!l.text_shadow}
            @change=${(e: Event) => this._patchLayer(i, { text_shadow: (e.target as HTMLInputElement).checked || undefined })} /> Readability shadow</label>
        </div>
        ${l.auto_color === true ? html`<div class="muted">Uses the colours, gradients and pictures of the layers under this one (pictures only when their server allows it).</div>` : nothing}
        ${l.auto_color === "difference" ? html`<div class="muted">Makes the whole layer invert against the layers under it. Best for text layers.</div>` : nothing}
      </div>`}
      ${this._entityList()}
      ${this._renderShape(i, l)}
      ${this._sec("transform", i, l)}
      ${this._sec("motion", i, l)}
      ${this._sec("effects", i, l)}
      ${this._renderStyles(i, l)}
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${l.interactive !== false}
          @change=${(e: Event) => this._patchLayer(i, { interactive: (e.target as HTMLInputElement).checked ? undefined : false })} />
          Taps reach this layer (untick to let taps pass through)</label>
        ${!l.folder
          ? html`<label class="check" title="On a scrolling page (＋ Add page under the canvas), this layer stays put on screen while the rest scrolls"><input type="checkbox" .checked=${!!l.pinned}
              @change=${(e: Event) => this._patchLayer(i, { pinned: (e.target as HTMLInputElement).checked || undefined })} />
              📌 Pin to screen (stays put while the page scrolls)</label>`
          : nothing}
        ${l.card
          ? html`<label>When the card is bigger than the layer
              <select @change=${(e: Event) => {
                const v = (e.target as HTMLSelectElement).value;
                this._patchLayer(i, { overflow: v === "visible" ? undefined : (v as "scroll") });
              }}>
                ${[["visible", "Let it spill out"], ["scroll", "Scroll inside the layer"], ["clip", "Cut it off"]].map(([v, t]) => html`<option value=${v} ?selected=${(l.overflow ?? "visible") === v}>${t}</option>`)}
              </select></label>`
          : nothing}
      </div>
      ${l.adjust ? nothing : this._renderActions(i, l)}
      ${this._sec("visibility", i, l)}
      ${this._sec("overrides", i, l)}
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${l.css ?? ""}
          @change=${(e: Event) => this._patchLayer(i, { css: (e.target as HTMLInputElement).value || undefined })} /></label>
      </details>
    `;
  }

  /** The layer a layer would clip to: the nearest unclipped layer below it in the same folder. */
  private _clipBase(i: number): number {
    const l = this._layers[i];
    if (!l || l.folder || l.share || l.adjust) return -1;
    for (let k = i - 1; k >= 0; k--) {
      const x = this._layers[k];
      if (x?.parent !== l.parent) continue;
      if (!x.clip_to_below) return x.folder || x.share || x.adjust ? -1 : k;
    }
    return -1;
  }

  /** Turns clipping on or off for a layer (Alt+click in the layers list, as in Photoshop). */
  private _toggleClip(i: number): void {
    const l = this._layers[i];
    if (!l) return;
    if (l.clip_to_below) this._patchLayer(i, { clip_to_below: undefined });
    else if (this._clipBase(i) >= 0) this._patchLayer(i, { clip_to_below: true });
  }

  /** Clipping mask: show this layer only inside the layer below it. */
  private _clipField(i: number, l: LayerConfig): TemplateResult {
    const b = this._clipBase(i);
    const base = this._layers[b];
    if (!base && !l.clip_to_below) return html``;
    const ok = !!(base && (base.shape || base.text || base.picture));
    return html`<label class="check" title="Like Photoshop's clipping mask: a picture, video or gradient only inside a shape, text or picture">
        <input type="checkbox" .checked=${!!l.clip_to_below} @change=${(e: Event) => this._patchLayer(i, { clip_to_below: (e.target as HTMLInputElement).checked || undefined })} />
        Clip to the layer below${base ? html` (<b>${base.name ?? "layer"}</b>)` : nothing}</label>
      ${l.clip_to_below && !ok ? html`<div class="muted">Clipping works when the layer below is a shape, text or picture.</div>` : nothing}`;
  }

  private _parentSelect(i: number, l: LayerConfig): TemplateResult {
    const ls = this._layers;
    const inner = new Set(descendants(ls, i));
    const opts = ls
      .map((x, j) => ({ x, j }))
      .filter(({ x, j }) => j !== i && x.id && (x.folder || (x.share && !l.share)) && !inner.has(j));
    if (!opts.length && !l.parent) return html``;
    return html`<label>In folder or shared space
      <select @change=${(e: Event) => this._setParent(i, (e.target as HTMLSelectElement).value)}>
        <option value="" ?selected=${!l.parent}>None (top level)</option>
        ${opts.map(({ x }) => html`<option value=${x.id} ?selected=${l.parent === x.id}>${x.folder ? "📁" : "▦"} ${x.name ?? x.id}</option>`)}
      </select>
    </label>`;
  }

  private _refreshField(img: NonNullable<LayerConfig["background_image"]>, set: (img: NonNullable<LayerConfig["background_image"]>) => void): TemplateResult {
    return html`<label>Load a new picture every
      <span class="pair"><input type="number" min="0" step="1" class="small" placeholder="off" .value=${img.refresh ? String(img.refresh) : ""}
        @change=${(e: Event) => {
          const n = Number((e.target as HTMLInputElement).value);
          set({ ...img, refresh: n > 0 ? n : undefined });
        }} /><span class="muted">minutes (for changing or random pictures; fades to the new one)</span></span>
    </label>`;
  }

  /** Free Transform and crop, also editable on the canvas (T and C). */
  private _renderTransform(i: number, l: LayerConfig, folder = false): TemplateResult {
    const c = l.crop ?? {};
    const warped = !!l.warp?.some((n) => Number(n));
    const setCrop = (k: "top" | "right" | "bottom" | "left", v: number) => {
      const next = { ...c, [k]: v || undefined } as Record<string, number | undefined>;
      for (const key of Object.keys(next)) if (!next[key]) delete next[key];
      this._patchLayer(i, { crop: Object.keys(next).length ? next : undefined });
    };
    const mode = (m: "transform" | "crop") => {
      const b = bus();
      b.mode = b.mode === m ? "move" : m;
      emit("state");
      this.requestUpdate();
    };
    if (folder)
      return html`<details class="section" ?open=${!!(l.rotation || l.skew_x || l.skew_y || warped)}>
        <summary>Transform</summary>
        <div class="muted">Turns, slants and adds perspective to everything in the folder as one, around the area its layers fill.</div>
        <div class="row">
          <button class=${bus().mode === "transform" ? "active-btn" : ""} @click=${() => mode("transform")}>⬚ Free Transform on canvas (T)</button>
        </div>
        ${this._range("Rotation", Number(l.rotation ?? 0), -180, 180, 1, "°", (n) => this._patchLayer(i, { rotation: n || undefined }))}
        ${this._range("Slant across", Number(l.skew_x ?? 0), -70, 70, 0.5, "°", (n) => this._patchLayer(i, { skew_x: n || undefined }))}
        ${this._range("Slant down", Number(l.skew_y ?? 0), -70, 70, 0.5, "°", (n) => this._patchLayer(i, { skew_y: n || undefined }))}
        <div class="row">
          <span class="muted">Perspective: ${warped ? "set (drag the corners in Free Transform)" : "drag the corners in Free Transform"}</span>
          ${warped ? html`<button @click=${() => this._patchLayer(i, { warp: undefined })}>Reset perspective</button>` : nothing}
        </div>
      </details>`;
    return html`<details class="section" ?open=${!!(l.skew_x || l.skew_y || warped || l.crop)}>
      <summary>Transform and crop</summary>
      <div class="row">
        <button class=${bus().mode === "transform" ? "active-btn" : ""} @click=${() => mode("transform")}>⬚ Free Transform on canvas (T)</button>
        <button class=${bus().mode === "crop" ? "active-btn" : ""} @click=${() => mode("crop")}>⛶ Crop on canvas (C)</button>
      </div>
      ${this._range("Slant across", Number(l.skew_x ?? 0), -70, 70, 0.5, "°", (n) => this._patchLayer(i, { skew_x: n || undefined }))}
      ${this._range("Slant down", Number(l.skew_y ?? 0), -70, 70, 0.5, "°", (n) => this._patchLayer(i, { skew_y: n || undefined }))}
      <div class="row">
        <span class="muted">Perspective: ${warped ? "set (drag the corners in Free Transform)" : "drag the corners in Free Transform"}</span>
        ${warped ? html`<button @click=${() => this._patchLayer(i, { warp: undefined })}>Reset perspective</button>` : nothing}
      </div>
      <div class="muted">Crop (% hidden from each edge)</div>
      <div class="grid2 crop-grid">
        ${(["top", "right", "bottom", "left"] as const).map(
          (k) => html`<label>${k[0].toUpperCase() + k.slice(1)} <span class="pair"><input type="number" min="0" max="99" step="0.5" .value=${String(c[k] ?? 0)}
            @change=${(e: Event) => setCrop(k, Number((e.target as HTMLInputElement).value))} /><span class="muted">%</span></span></label>`,
        )}
      </div>
    </details>`;
  }

  /** Every action Home Assistant offers, scripts and scenes first, for the action pickers. */
  private _actionOptions(): { id: string; name: string }[] {
    const sv = (this._hass?.services ?? {}) as Record<string, Record<string, { name?: string; description?: string }>>;
    const out: { id: string; name: string }[] = [];
    const st = this._hass?.states ?? {};
    for (const id of Object.keys(st).filter((e) => e.startsWith("script.")).sort())
      out.push({ id, name: `Script: ${String(st[id].attributes?.friendly_name ?? id)}` });
    for (const [d, list] of Object.entries(sv).sort(([a], [b]) => a.localeCompare(b)))
      for (const [n, info] of Object.entries(list).sort(([a], [b]) => a.localeCompare(b))) {
        const id = `${d}.${n}`;
        if (d === "script" && st[id]) continue;
        out.push({ id, name: info?.name || n.replace(/_/g, " ") });
      }
    return out;
  }

  /** Picks an action from a list (with search), its target entity, and shows the data it takes. */
  private _actionPicker(a: ActionConfig, set: (patch: Partial<ActionConfig>) => void, entity?: string): TemplateResult {
    const id = String(a.perform_action ?? a.service ?? "");
    const opts = this._actionOptions();
    const sv = (this._hass?.services ?? {}) as Record<string, Record<string, { fields?: Record<string, { name?: string; required?: boolean; example?: unknown }> }>>;
    const [d, n] = id.split(".");
    const fields = Object.entries((d && n && sv[d]?.[n]?.fields) || {}).filter(([k]) => !k.startsWith("advanced"));
    const target = (a.target as { entity_id?: string | string[] } | undefined)?.entity_id;
    const tgt = Array.isArray(target) ? target.join(", ") : target ?? "";
    const info = d && n ? (sv[d]?.[n] as object | undefined) : undefined;
    const needsTarget = !!d && (info ? "target" in info : d !== "script" && d !== "scene");
    const ed = entity?.includes(".") ? entity.split(".")[0] : "";
    const own = ed ? Object.entries(sv[ed] ?? {}).sort(([x], [y]) => x.localeCompare(y)) : [];
    const ename = entity ? String(this._hass?.states?.[entity]?.attributes?.friendly_name ?? entity) : "";
    const onEntity = tgt === entity || (!tgt && id.startsWith(`${ed}.`));
    return html`${own.length
        ? html`<label>Actions for ${ename}
            <select @change=${(e: Event) => {
              const v = (e.target as HTMLSelectElement).value;
              if (v) set({ action: "perform-action", perform_action: v, service: undefined, target: v === entity ? undefined : { entity_id: entity } });
            }}>
              <option value="" ?selected=${!onEntity || !id.startsWith(`${ed}.`)}>Pick one…</option>
              ${own.map(([k, f]) => html`<option value=${`${ed}.${k}`} ?selected=${onEntity && id === `${ed}.${k}`}>${(f as { name?: string })?.name || k.replace(/_/g, " ")}</option>`)}
            </select>
          </label>
          <div class="muted">Or pick any action below.</div>`
        : nothing}
      <label>Action
        <select @change=${(e: Event) => {
          const v = (e.target as HTMLSelectElement).value;
          set({ action: "perform-action", perform_action: v || undefined, service: undefined, ...(v.startsWith("script.") || v.startsWith("scene.") ? { target: undefined } : {}) });
        }}>
          <option value="" ?selected=${!id}>Pick an action…</option>
          ${id && !opts.some((o) => o.id === id) ? html`<option value=${id} selected>${id}</option>` : nothing}
          ${opts.map((o) => html`<option value=${o.id} ?selected=${o.id === id}>${o.name} (${o.id})</option>`)}
        </select>
      </label>
      <label>Or type it <input type="text" list="lc-actions" placeholder="script.goodnight or light.turn_on" .value=${id}
        @change=${(e: Event) => set({ action: "perform-action", perform_action: (e.target as HTMLInputElement).value.trim() || undefined, service: undefined })} /></label>
      <datalist id="lc-actions">${opts.map((o) => html`<option value=${o.id}>${o.name}</option>`)}</datalist>
      ${needsTarget
        ? html`<label>On <input type="text" list="lc-entities" placeholder=${`e.g. ${d}.kitchen (comma for several)`} .value=${tgt}
            @change=${(e: Event) => {
              const v = (e.target as HTMLInputElement).value.split(",").map((x) => x.trim()).filter(Boolean);
              set({ target: v.length ? { entity_id: v.length === 1 ? v[0] : v } : undefined });
            }} /></label>`
        : nothing}
      ${fields.length
        ? html`<div class="muted">It takes: ${fields.map(([k, f], j) => html`${j ? ", " : ""}<b>${k}</b>${f?.required ? " (needed)" : ""}`)}</div>`
        : nothing}
      <div class="muted">Data (YAML), optional</div>
      ${this._yaml(a.data ?? {}, (v) => set({ data: v && typeof v === "object" && Object.keys(v as object).length ? (v as Record<string, unknown>) : undefined }))}`;
  }

  /** Tap, hold and double tap actions for any layer, so shapes, text and pictures can act as buttons. */
  private _renderActions(i: number, l: LayerConfig): TemplateResult {
    const kinds = [["tap_action", "Tap"], ["hold_action", "Hold"], ["double_tap_action", "Double tap"]] as const;
    const types: [ActionConfig["action"], string][] = [
      ["none", "Nothing (the card's own)"], ["toggle", "Toggle"], ["more-info", "Show more info"], ["navigate", "Go to a view"],
      ["url", "Open a web address"], ["perform-action", "Run an action or script"], ["assist", "Open Assist"],
    ];
    const any = kinds.some(([k]) => l[k] && l[k]!.action !== "none");
    const ent = l.entity ?? (l.card as { entity?: string } | undefined)?.entity ?? "";
    return html`<details class="section" ?open=${any}>
      <summary>Tap actions ${any ? html`<span class="badge">on</span>` : nothing}</summary>
      <div class="muted">Make this layer a button. When set, these take over from the card's own taps.</div>
      ${this._entityField("Entity", ent, (id) => this._patchLayer(i, { entity: id || undefined }), undefined, "e.g. light.kitchen")}
      ${kinds.map(([k, label]) => {
        const a = l[k];
        const setWhole = (v: ActionConfig | undefined) => this._patchLayer(i, { [k]: v });
        const where = this._actionWhere(label, a, setWhole);
        if (a?.action === "layer-card") return html`<div class="action-row">${where}${this._localActionEditor(a, setWhole)}</div>`;
        if (haSelectorReady() && this._hass)
          return html`<div class="action-row">${where}${this._haAction(label, a, setWhole)}</div>`;
        const set = (patch: Partial<ActionConfig> | undefined) => {
          if (!patch) return this._patchLayer(i, { [k]: undefined });
          const next: Record<string, unknown> = { ...(a ?? { action: "none" }), ...patch };
          for (const key of Object.keys(next)) if (next[key] === undefined || next[key] === "") delete next[key];
          this._patchLayer(i, { [k]: next as unknown as ActionConfig });
        };
        return html`<div class="action-row">${where}
          <label>${label}
            <select @change=${(e: Event) => {
              const v = (e.target as HTMLSelectElement).value as ActionConfig["action"];
              if (v === "none") set(undefined);
              else set({ action: v });
            }}>${types.map(([v, t]) => html`<option value=${v} ?selected=${(a?.action ?? "none") === v}>${t}</option>`)}</select>
          </label>
          ${a?.action === "navigate"
            ? html`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${a.navigation_path ?? ""}
                @change=${(e: Event) => set({ navigation_path: (e.target as HTMLInputElement).value.trim() })} /></label>`
            : nothing}
          ${a?.action === "url"
            ? html`<label>Web address <input type="text" placeholder="https://…" .value=${a.url_path ?? ""}
                @change=${(e: Event) => set({ url_path: (e.target as HTMLInputElement).value.trim() })} /></label>`
            : nothing}
          ${a?.action === "perform-action" || a?.action === "call-service" ? this._actionPicker(a, set, ent || undefined) : nothing}
        </div>`;
      })}
    </details>`;
  }

  // ---------- device layouts ----------

  private _renderLayouts(): TemplateResult {
    const c = this._config!;
    const ls = c.layouts ?? [];
    const cur = bus().layout;
    const setLayout = (id: string) => {
      bus().layout = id;
      emit("state");
      this.requestUpdate();
    };
    const setList = (list: NonNullable<LayerCardConfig["layouts"]>) => this._patchCard({ layouts: list.length ? list : undefined });
    const presets: [string, string, string][] = [
      ["phone", "Phone", "(max-width: 600px)"],
      ["tablet", "Tablet", "(min-width: 601px) and (max-width: 1100px)"],
      ["portrait", "Portrait screens", "(orientation: portrait)"],
      ["wide", "Wide screens", "(min-width: 1101px)"],
    ];
    const def = ls.find((x) => x.id === cur);
    return html`<div class="row layouts-row">
        <label class="inline">Device layout
          <select @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            if (v.startsWith("+")) {
              const p = presets.find((x) => x[0] === v.slice(1))!;
              let id = p[0];
              let n = 2;
              while (ls.some((x) => x.id === id)) id = `${p[0]}${n++}`;
              setList([...ls, { id, name: p[1], media: p[2] }]);
              setLayout(id);
            } else setLayout(v);
          }}>
            <option value="" ?selected=${!cur}>Default</option>
            ${ls.map((x) => html`<option value=${x.id} ?selected=${cur === x.id}>${x.name ?? x.id}</option>`)}
            <optgroup label="Add a layout">
              ${presets.map(([id, n]) => html`<option value=${`+${id}`}>+ ${n}</option>`)}
            </optgroup>
          </select>
        </label>
        ${def
          ? html`<label class="inline">Used when <input type="text" .value=${def.media ?? ""} title="A CSS media query"
                @change=${(e: Event) => setList(ls.map((x) => (x.id === def.id ? { ...x, media: (e.target as HTMLInputElement).value.trim() || undefined } : x)))} /></label>
              ${c.design
                ? html`<label class="inline">Canvas <input type="number" class="small" min="100" .value=${String(def.design?.width ?? c.design.width)}
                      @change=${(e: Event) => setList(ls.map((x) => (x.id === def.id ? { ...x, design: { ...(x.design ?? c.design!), width: Number((e.target as HTMLInputElement).value) || c.design!.width } } : x)))} />
                    × <input type="number" class="small" min="100" .value=${String(def.design?.height ?? c.design.height)}
                      @change=${(e: Event) => setList(ls.map((x) => (x.id === def.id ? { ...x, design: { ...(x.design ?? c.design!), height: Number((e.target as HTMLInputElement).value) || c.design!.height } } : x)))} /> px</label>`
                : nothing}
              <button class="danger" @click=${() => {
                setList(ls.filter((x) => x.id !== def.id));
                this._setLayers(this._layers.map((l) => {
                  if (!l.layouts?.[def.id]) return l;
                  const next = { ...l.layouts };
                  delete next[def.id];
                  return clean({ ...l, layouts: Object.keys(next).length ? next : undefined });
                }));
                setLayout("");
              }}>Remove layout</button>`
          : html`<span class="muted">${ls.length ? "Pick a layout to move and resize layers for it." : "Add phone or tablet layouts: one card, laid out per device."}</span>`}
      </div>`;
  }

  // ---------- right-click menu ----------

  private _renderMenu(): TemplateResult {
    const m = this._menu!;
    const i = m.index;
    const l = this._layers[i];
    const sel = this._selection();
    const close = () => (this._menu = undefined);
    const item = (label: string, fn: () => void, disabled = false) =>
      html`<button ?disabled=${disabled} @click=${() => { close(); fn(); }}>${label}</button>`;
    const mode = (md: "transform" | "crop") => {
      bus().mode = md;
      emit("state");
    };
    const n = this._layers.length;
    const x = Math.min(m.x, window.innerWidth - 230);
    // Open upwards in the lower half of the screen so the menu stays on it.
    const pos = m.y > window.innerHeight / 2 ? `bottom:${Math.max(4, window.innerHeight - m.y)}px` : `top:${Math.max(4, m.y)}px`;
    return html`<div class="menu-back" @pointerdown=${close} @contextmenu=${(e: Event) => { e.preventDefault(); close(); }}></div>
      <div class="ctx-menu" style="left:${x}px;${pos}">
        ${(m.under?.length ?? 0) > 1
          ? html`<div class="ctx-title">Layers here</div>
              ${m.under!.map((k) => html`<button class=${k === this._selected ? "on" : ""} @click=${() => { close(); this._setMulti([]); this._select(k); }}>
                ${k === this._selected ? "● " : ""}${this._layers[k]?.name ?? this._layers[k]?.card?.type ?? "Layer"}</button>`)}
              <hr />`
          : nothing}
        ${!l
          ? html`${item("Paste layers", () => this._pasteLayers())}
              ${item("Add a card…", () => this._openModal({ kind: "add", index: -1 }))}
              ${item("Add text", () => this._addSpecial("text"))}
              ${item("New folder", () => this._addSpecial("folder"))}`
          : html`<div class="ctx-title">${l.name ?? l.card?.type ?? "Layer"}${sel.length > 1 ? ` + ${sel.length - 1}` : ""}</div>
              ${l.card ? item("Edit card…", () => this._openModal({ kind: "card", index: i })) : nothing}
              ${l.card ? item("Change card…", () => this._openModal({ kind: "change", index: i })) : nothing}
              ${l.share ? item("Shared space options…", () => this._openModal({ kind: "share", index: i })) : nothing}
              ${item("Duplicate", () => this._duplicate(i))}
              ${item("Delete", () => this._delete(i))}
              ${l.clip_to_below
                ? item("Release clipping mask", () => this._toggleClip(i))
                : !l.folder && !l.share && !l.adjust ? item("Create clipping mask", () => this._toggleClip(i), this._clipBase(i) < 0) : nothing}
              <hr />
              ${item("Bring to front", () => this._move(i, n - 1), i >= n - 1)}
              ${item("Bring forward", () => this._move(i, i + 1), i >= n - 1)}
              ${item("Send backward", () => this._move(i, i - 1), i <= 0)}
              ${item("Send to back", () => this._move(i, 0), i <= 0)}
              <hr />
              ${sel.length > 1 ? item("Share space", () => this._wrap("share")) : nothing}
              ${item(sel.length > 1 ? "Put in a new folder" : "Put in a folder", () => this._wrap("folder"))}
              ${l.parent || l.folder || l.share ? item(l.folder || l.share ? "Remove folder, keep layers" : "Take out of folder", () => this._unwrap()) : nothing}
              ${!l.folder && !l.share && !l.adjust ? item(l.lock_scale ? "Turn lock scale off" : "Lock scale", () => this._toggleLockScale(i)) : nothing}
              ${item(l.locked ? "Unlock" : "Lock", () => this._patchLayer(i, { locked: l.locked ? undefined : true }))}
              ${item(l.hidden ? "Show" : "Hide", () => this._patchLayer(i, { hidden: l.hidden ? undefined : true }))}
              ${item("Free Transform (T)", () => mode("transform"))}
              ${!l.folder ? item("Crop (C)", () => mode("crop")) : nothing}
              <hr />
              ${item("Copy layers", () => this._copyLayers())}
              ${item("Paste layers", () => this._pasteLayers())}
              ${item("Copy style", () => {
                this._styleClip = this._styleOf(l);
                this._note = "Style copied";
              })}
              ${item("Paste style", () => this._styleClip && this._applyStyle(this._styleClip), !this._styleClip)}`}
      </div>`;
  }

  // ---------- pop-ups ----------

  private _renderModal(): TemplateResult {
    const m = this._modal!;
    const close = () => this._openModal(undefined);
    const l = this._layers[m.index];
    let title = "";
    let body: TemplateResult | typeof nothing = nothing;
    if (m.kind === "card" && l?.card) {
      title = `Edit card: ${l.name ?? l.card.type}`;
      const r = bus().rects[m.index];
      const w = Math.round(r?.width || 400);
      const h = l.height === undefined || l.height === "auto" || !r?.height ? 0 : Math.round(r.height);
      body = html`<div class="card-edit">
        <div class="card-edit-form">${this._renderCardEditor(m.index, l)}</div>
        <div class="card-edit-preview">
          <div class="muted">Preview at the layer's size (${w}${h ? ` × ${h}` : ""} px)</div>
          <div class="cp-stage"><div class="cp-box" style="width:${w}px;${h ? `height:${h}px;` : ""}">${this._cardPreview(l.card as Record<string, unknown>)}</div></div>
        </div>
      </div>`;
    } else if (m.kind === "add" || m.kind === "change") {
      title = m.kind === "add" ? "Add a card" : `Change card: ${l?.name ?? ""}`;
      body = this._renderAddDialog(m.kind === "change" ? m.index : -1);
    } else if (m.kind === "share" && l?.share) {
      title = `Shared space: ${l.name ?? ""}`;
      body = this._renderShareDialog(m.index, l);
    } else if (m.kind === "designs") {
      title = "Starter designs";
      body = this._renderGallery();
    } else if (m.kind === "design" && this._design) {
      title = this._design.file.name;
      body = this._renderDesignForm();
    } else if (m.kind === "export") {
      title = "Design file";
      body = this._renderExport();
    } else {
      queueMicrotask(close);
    }
    return html`<div class="modal-back" @pointerdown=${(e: Event) => e.target === e.currentTarget && close()}>
      <div class="modal ${m.kind === "export" ? "share" : m.kind}">
        <div class="modal-head"><b>${title}</b><span class="spacer"></span><button class="primary-btn" @click=${close}>Done</button></div>
        <div class="modal-body">${body}</div>
      </div>
    </div>`;
  }

  // ---------- design files and starter designs ----------

  private _openGallery(): void {
    this._openModal({ kind: "designs", index: -1 });
    remoteTemplates().then((r) => {
      if (r.length) {
        this._templates = mergeTemplates(r);
        this.requestUpdate();
      }
    });
  }

  private _openDesign(file: DesignFile): void {
    this._design = { file, map: suggestEntities(file.slots, this._hass), pics: {} };
    this._openModal({ kind: "design", index: -1 });
  }

  private _pickDesignFile(): void {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.onchange = async () => {
      const f = input.files?.[0];
      if (!f) return;
      try {
        this._openDesign(parseDesign(await f.text(), this._hass));
      } catch (e) {
        this._note = (e as Error).message;
        this.requestUpdate();
      }
    };
    input.click();
  }

  /** A small live copy of a design, at the card's real layout. */
  private _designThumb(key: string, cfg: LayerCardConfig): HTMLElement {
    let el = this._thumbs.get(key);
    if (!el) {
      el = document.createElement("layer-card") as NonNullable<typeof el>;
      (el as unknown as { preview: boolean }).preview = true;
      this._thumbs.set(key, el);
    }
    const json = JSON.stringify(cfg);
    if (el._lcJson !== json) {
      el._lcJson = json;
      try {
        el.setConfig?.(JSON.parse(json));
      } catch {
        /* a broken design shows nothing */
      }
    }
    el.hass = this._hass;
    return el;
  }

  private _previewConfig(file: DesignFile, map: Record<string, string>, pics: Record<string, File> = {}): LayerCardConfig {
    const urls: Record<string, string> = {};
    for (const [k, f] of Object.entries(pics)) {
      if (!this._picUrls.has(f)) this._picUrls.set(f, URL.createObjectURL(f));
      urls[k] = this._picUrls.get(f)!;
    }
    return designConfig(file, map, urls);
  }

  private _renderGallery(): TemplateResult {
    return html`<div class="gallery">
      <div class="muted">Pick a design, then choose which of your entities it uses. Previews use your own entities.</div>
      <div class="gallery-grid">
        ${this._templates.map((t) => {
          const key = `g:${t.id ?? t.name}`;
          return html`<button class="design-tile" @click=${() => this._openDesign(t)}>
            <div class="design-thumb">${this._designThumb(key, this._previewConfig(t, suggestEntities(t.slots, this._hass)))}</div>
            <b>${t.name}</b>
            ${t.description ? html`<span class="muted">${t.description}</span>` : nothing}
          </button>`;
        })}
      </div>
      <div class="actions">
        <button @click=${() => this._pickDesignFile()}>⤒ Open a design file…</button>
        <span class="muted">${this._note || "Made something nice? Export it from the Card tab and share the file."}</span>
      </div>
    </div>`;
  }

  private _renderDesignForm(): TemplateResult {
    const d = this._design!;
    const f = d.file;
    const set = (p: Partial<NonNullable<LayerCardEditor["_design"]>>) => {
      this._design = { ...d, ...p };
    };
    const asks = Object.entries(f.assets ?? {}).filter(([, a]) => a.prompt);
    const packed = Object.values(f.assets ?? {}).filter((a) => a.data).length;
    const empty = this._layers.length === 0;
    return html`<div class="design-form">
      <div class="design-fields">
        ${f.description ? html`<div class="muted">${f.description}</div>` : nothing}
        ${f.slots.length
          ? html`<div class="section-title">Your entities</div>
              ${f.slots.map((s) => {
                return this._entityField(`${s.label ?? s.id}${s.optional ? " (optional, leave empty to leave it out)" : ""}`, d.map[s.id],
                  (id) => set({ map: { ...d.map, [s.id]: id } }), [s.domain], s.id);
              })}`
          : nothing}
        ${asks.length
          ? html`<div class="section-title">Your pictures</div>
              ${asks.map(([k, a]) => html`<label>${a.prompt}
                <span class="row"><label class="upload-btn">${d.pics[k] ? `✓ ${d.pics[k].name}` : "⤒ Choose…"}<input type="file" accept="image/*,video/*" hidden
                  @change=${(e: Event) => {
                    const file = (e.target as HTMLInputElement).files?.[0];
                    if (file) set({ pics: { ...d.pics, [k]: file } });
                  }} /></label></span></label>`)}
              <div class="muted">You can also add or change pictures later in each layer.</div>`
          : nothing}
        ${packed ? html`<div class="muted">${packed} picture${packed === 1 ? "" : "s"} or video${packed === 1 ? "" : "s"} inside the file will be uploaded to Home Assistant.</div>` : nothing}
        ${d.error ? html`<div class="upload-error">${d.error}</div>` : nothing}
        <div class="actions">
          ${empty
            ? html`<button class="primary-btn" ?disabled=${!!d.busy} @click=${() => this._applyDesign("replace")}>${d.busy ?? "Use this design"}</button>`
            : html`<button class="primary-btn" ?disabled=${!!d.busy} title="Adds the design's layers in a new folder" @click=${() => this._applyDesign("add")}>${d.busy ?? "Add on top"}</button>
                <button ?disabled=${!!d.busy} title="Replaces this card's layers and settings" @click=${() => this._applyDesign("replace")}>Replace this card</button>`}
          <button ?disabled=${!!d.busy} @click=${() => this._openGallery()}>Back</button>
        </div>
      </div>
      <div class="design-preview">${this._designThumb("design", this._previewConfig(f, d.map, d.pics))}</div>
    </div>`;
  }

  /** Uploads the design's pictures, points it at the chosen entities and puts it on the card. */
  private async _applyDesign(mode: "replace" | "add"): Promise<void> {
    const d = this._design;
    if (!d || !this._config) return;
    this._design = { ...d, busy: "Uploading…", error: undefined };
    try {
      const urls: Record<string, string> = {};
      for (const [k, a] of Object.entries(d.file.assets ?? {})) {
        const f = d.pics[k] ?? (a.data ? assetFile(a, k) : undefined);
        if (f) urls[k] = f.type.startsWith("video/") ? await this._uploadVideo(f) : await this._upload(f);
      }
      const cfg = designConfig(d.file, d.map, urls);
      if (mode === "replace") {
        this._commit(clean({ ...cfg, type: this._config.type }));
        this._select(-1);
      } else {
        const taken = new Set(this._layers.map((l) => l.id).filter((x): x is string => !!x));
        const folder: LayerConfig = { name: d.file.name, id: newId("folder"), folder: {} };
        const added = renameIds(cfg.layers, taken).map((l) => (l.parent ? l : { ...l, parent: folder.id }));
        this._setLayers([...this._layers, folder, ...added]);
        this._select(this._layers.length - added.length - 1);
      }
      this._design = undefined;
      this._openModal(undefined);
    } catch (e) {
      this._design = { ...d, busy: undefined, error: (e as Error).message };
    }
  }

  private _renderExport(): TemplateResult {
    const x = (this._export ??= { name: "My design" });
    const go = async () => {
      this._export = { ...x, busy: true, note: undefined };
      try {
        const { file, skipped } = await exportDesign(this._config!, this._hass, x.name);
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([JSON.stringify(file, null, 1)], { type: "application/json" }));
        a.download = designFileName(x.name);
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
        const n = Object.keys(file.assets).length;
        this._export = {
          name: x.name,
          note: `Saved ${a.download} with ${n} file${n === 1 ? "" : "s"} inside and ${file.slots.length} entit${file.slots.length === 1 ? "y" : "ies"} to choose on import.` +
            (skipped.length ? ` Couldn't pack: ${skipped.join(", ")} (kept as links).` : ""),
        };
      } catch (e) {
        this._export = { name: x.name, note: (e as Error).message };
      }
    };
    return html`<div class="design-fields">
      <div class="muted">Saves the whole card in one file: layers, settings, and the pictures and videos uploaded to Home Assistant. Opening it on another home asks which entities to use.</div>
      <label>Name <input type="text" .value=${x.name} @input=${(e: Event) => (this._export = { ...x, name: (e.target as HTMLInputElement).value })} /></label>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!x.busy} @click=${go}>${x.busy ? "Packing…" : "⤓ Download design file"}</button>
        <button @click=${() => this._pickDesignFile()}>⤒ Open a design file…</button>
      </div>
      ${x.note ? html`<div class="muted">${x.note}</div>` : nothing}
    </div>`;
  }

  private _renderShareDialog(i: number, l: LayerConfig): TemplateResult {
    const sh = l.share!;
    const set = (patch: Partial<NonNullable<LayerConfig["share"]>>) => this._patchLayer(i, { share: { ...sh, ...patch } });
    const kids = layerTree(this._layers).kids.get(i) ?? [];
    const others = this._layers.map((x, j) => ({ x, j })).filter(({ x, j }) => j !== i && !kids.includes(j) && !x.folder && !x.share && !x.adjust && !descendants(this._layers, i).includes(j));
    const arr = sh.arrange ?? "row";
    const showWhen = (k: number) => {
      const v = this._layers[k].visibility;
      if (!v?.length) return { mode: "always", entity: "", state: "on" };
      const c = v[0];
      if (v.length === 1 && c.condition === "state" && (c.entity || c.entity_id)) return { mode: "entity", entity: String(c.entity ?? c.entity_id), state: String(c.state ?? "on") };
      return { mode: "custom", entity: "", state: "" };
    };
    const setShow = (k: number, entity: string, state: string) =>
      this._patchLayer(k, { visibility: entity ? [{ condition: "state", entity, state: state || "on" }] : undefined });
    return html`<div class="share-dialog">
      <div class="share-arrange">
        ${[["row", "▥ Side by side"], ["column", "☰ Stacked"], ["grid", "▦ Grid"], ["turns", "⟳ Take turns"]].map(
          ([v, t]) => html`<button class="choice ${arr === v ? "on" : ""}" @click=${() => set({ arrange: v as "row" })}>${t}</button>`,
        )}
      </div>
      <div class="grid2">
        ${arr === "turns"
          ? this._range("Each shows for", Number(sh.interval ?? 5), 1, 60, 1, "s", (n) => set({ interval: n }))
          : this._range("Gap", Number(sh.gap ?? 8), 0, 64, 1, "px", (n) => set({ gap: n }))}
        ${arr === "row" || arr === "column"
          ? html`<label>Line up <select @change=${(e: Event) => set({ align: (e.target as HTMLSelectElement).value as "stretch" })}>
              ${[["stretch", "Fill"], ["start", "Start"], ["center", "Centre"], ["end", "End"]].map(([v, t]) => html`<option value=${v} ?selected=${(sh.align ?? "stretch") === v}>${t}</option>`)}
            </select></label>`
          : nothing}
      </div>
      <div class="muted">Members that are hidden give their space to the others. ${arr === "turns" ? "Members that are showing take turns." : ""}</div>
      <div class="member-list">
        <div class="member head"><span>Member</span><span>Show</span><span>Order</span><span></span></div>
        ${kids.map((k, n) => {
          const x = this._layers[k];
          const w = showWhen(k);
          return html`<div class="member">
            <span class="name">${this._kindIcon(x)} ${x.name ?? x.card?.type ?? "Layer"}</span>
            <span class="show">
              ${w.mode === "custom"
                ? html`<span class="muted">custom conditions</span> <button @click=${() => setShow(k, "", "")}>Always</button>`
                : html`<select @change=${(e: Event) => {
                    const v = (e.target as HTMLSelectElement).value;
                    if (v === "always") setShow(k, "", "");
                    else {
                      const ent = Object.keys(this._hass?.states ?? {}).find((id) => /^(switch|binary_sensor|light|input_boolean|fan)\./.test(id)) ?? "";
                      setShow(k, w.entity || ent || "binary_sensor.example", "on");
                    }
                  }}>
                    <option value="always" ?selected=${w.mode === "always"}>Always</option>
                    <option value="entity" ?selected=${w.mode === "entity"}>When an entity is…</option>
                  </select>
                  ${w.mode === "entity"
                    ? html`<input type="text" list="lc-entities" .value=${w.entity} @change=${(e: Event) => setShow(k, (e.target as HTMLInputElement).value.trim(), w.state)} />
                        <input type="text" class="small" .value=${w.state} title="State, e.g. on" @change=${(e: Event) => setShow(k, w.entity, (e.target as HTMLInputElement).value.trim())} />
                        <span class="muted">${this._hass?.states?.[w.entity] ? `now ${this._hass.states[w.entity].state}` : ""}</span>`
                    : nothing}`}
            </span>
            <span>
              <button class="icon" ?disabled=${n === 0} title="Earlier" @click=${() => this._swap(k, kids[n - 1])}>↑</button>
              <button class="icon" ?disabled=${n === kids.length - 1} title="Later" @click=${() => this._swap(k, kids[n + 1])}>↓</button>
            </span>
            <button class="icon" title="Take out of the shared space" @click=${() => this._setParent(k, "")}>✕</button>
          </div>`;
        })}
        ${kids.length === 0 ? html`<div class="muted">No members yet.</div>` : nothing}
      </div>
      ${others.length
        ? html`<label>Add a member <select @change=${(e: Event) => {
            const j = Number((e.target as HTMLSelectElement).value);
            if (j >= 0) this._setParent(j, l.id!);
          }}>
            <option value="-1">Pick a layer…</option>
            ${others.map(({ x, j }) => html`<option value=${j}>${x.name ?? x.card?.type ?? `Layer ${j + 1}`}</option>`)}
          </select></label>`
        : nothing}
      ${this._entityList()}
    </div>`;
  }

  /** Adds card layers (or, with a layer to change, swaps that layer's card) and opens the card editor. */
  private _useCards(cards: Record<string, unknown>[], change: number): void {
    if (!cards.length) return;
    if (change >= 0) {
      this._patchLayer(change, { card: cards[0] as LayerConfig["card"] });
      this._openModal({ kind: "card", index: change });
      return;
    }
    if (this._multi.length) this._setMulti([]);
    const ls = this._layers;
    const sel = ls[this._selected];
    const folder = sel?.folder ? sel.id : undefined;
    const added = cards.map((card, k) => {
      const ent = (card as { entity?: string }).entity;
      const name = ent ? String(this._hass?.states?.[ent]?.attributes?.friendly_name ?? ent) : String(card.type);
      const l: LayerConfig = { name, card: card as LayerConfig["card"], x: 10 + k * 4, y: 10 + k * 6, width: 40, height: "auto" };
      if (folder) l.parent = folder;
      return l;
    });
    const layers = [...ls, ...added];
    this._setLayers(layers);
    if (added.length > 1) this._setMulti(added.map((_, k) => ls.length + k));
    this._select(layers.length - 1);
    this._panel = "settings";
    if (added.length === 1) this._openModal({ kind: "card", index: layers.length - 1 });
    else this._openModal(undefined);
  }

  private _cp?: { el: HTMLElement & { hass?: Hass; setConfig?: (c: unknown) => void; preview?: boolean }; type: string; json: string };

  /** One live preview for the card editor pop-up, updated in place as the card's settings change. */
  private _cardPreview(config: Record<string, unknown>): HTMLElement {
    const json = JSON.stringify(config);
    const cp = this._cp;
    if (cp && cp.type === config.type) {
      if (cp.json !== json) {
        cp.json = json;
        try {
          cp.el.setConfig?.(JSON.parse(json));
        } catch {
          /* keep showing the last good config */
        }
      }
      cp.el.hass = this._hass;
      return cp.el;
    }
    const wait = document.createElement("div") as HTMLElement & { hass?: Hass };
    wait.className = "preview-wait";
    wait.textContent = "Loading preview…";
    this._cp = { el: wait, type: String(config.type), json };
    (async () => {
      try {
        const helpers = await window.loadCardHelpers!();
        const el = helpers.createCardElement(JSON.parse(json)) as unknown as NonNullable<LayerCardEditor["_cp"]>["el"];
        el.hass = this._hass;
        el.preview = true;
        el.addEventListener("ll-rebuild", (e) => {
          e.stopPropagation();
          this._cp = undefined;
          this.requestUpdate();
        });
        if (this._cp?.el === wait) this._cp = { el, type: String(config.type), json };
      } catch {
        wait.textContent = "No preview for this card";
      }
      this.requestUpdate();
    })();
    return wait;
  }

  private _preview(config: Record<string, unknown>): HTMLElement {
    const key = JSON.stringify(config);
    let el = this._previews.get(key);
    if (el) {
      (el as HTMLElement & { hass?: Hass }).hass = this._hass;
      return el;
    }
    el = document.createElement("div");
    el.className = "preview-wait";
    el.textContent = "Loading preview…";
    this._previews.set(key, el);
    (async () => {
      try {
        const helpers = await window.loadCardHelpers!();
        const card = helpers.createCardElement(config) as unknown as HTMLElement & { hass?: Hass; preview?: boolean };
        card.hass = this._hass;
        card.preview = true;
        this._previews.set(key, card);
      } catch {
        el!.textContent = "No preview";
      }
      this.requestUpdate();
    })();
    return el;
  }

  /** Suggested cards for the ticked entities, like Home Assistant's own "Add by entity". */
  private _suggestions(ids: string[]): { label: string; cards: Record<string, unknown>[] }[] {
    if (!ids.length) return [];
    const st = this._hass?.states ?? {};
    const dom = (id: string) => id.split(".")[0];
    const numeric = (id: string) => st[id] && isFinite(parseFloat(st[id].state)) && !!st[id].attributes?.unit_of_measurement;
    const out: { label: string; cards: Record<string, unknown>[] }[] = [];
    if (ids.length === 1) {
      const e = ids[0];
      const d = dom(e);
      out.push({ label: "Tile", cards: [{ type: "tile", entity: e }] });
      const special: Record<string, Record<string, unknown>> = {
        light: { type: "light", entity: e },
        climate: { type: "thermostat", entity: e },
        water_heater: { type: "thermostat", entity: e },
        humidifier: { type: "humidifier", entity: e },
        media_player: { type: "media-control", entity: e },
        camera: { type: "picture-entity", entity: e },
        weather: { type: "weather-forecast", entity: e, forecast_type: "daily" },
        alarm_control_panel: { type: "alarm-panel", entity: e },
        plant: { type: "plant-status", entity: e },
        todo: { type: "todo-list", entity: e },
        calendar: { type: "calendar", entities: [e] },
        person: { type: "entity", entity: e },
        image: { type: "picture-entity", entity: e },
      };
      if (special[d]) out.push({ label: String(special[d].type).replace(/-/g, " "), cards: [special[d]] });
      if (numeric(e)) {
        out.push({ label: "Gauge", cards: [{ type: "gauge", entity: e }] });
        out.push({ label: "Sensor", cards: [{ type: "sensor", entity: e, graph: "line" }] });
        out.push({ label: "History graph", cards: [{ type: "history-graph", entities: [e] }] });
      }
      if (["light", "switch", "input_boolean", "fan", "script", "scene", "lock", "cover", "button", "input_button"].includes(d))
        out.push({ label: "Button", cards: [{ type: "button", entity: e }] });
      out.push({ label: "Entity", cards: [{ type: "entity", entity: e }] });
      return out;
    }
    out.push({ label: "Entities list", cards: [{ type: "entities", entities: ids }] });
    out.push({ label: "Glance", cards: [{ type: "glance", entities: ids }] });
    out.push({ label: `A tile for each (${ids.length} layers)`, cards: ids.map((e) => ({ type: "tile", entity: e })) });
    const nums = ids.filter(numeric);
    if (nums.length) out.push({ label: "History graph", cards: [{ type: "history-graph", entities: nums }] });
    out.push({ label: "Tiles in a grid", cards: [{ type: "grid", columns: Math.min(4, ids.length), square: false, cards: ids.map((e) => ({ type: "tile", entity: e })) }] });
    return out;
  }

  private _treeCache?: { key: string; tree: ReturnType<LayerCardEditor["_buildTree"]> };
  private _entityTree(): ReturnType<LayerCardEditor["_buildTree"]> {
    const h = this._hass as unknown as { areas?: unknown; devices?: unknown; entities?: unknown } | undefined;
    const key = `${this._entityIds().length}|${this._areaQuery}`;
    if (this._treeCache?.key === key && (this._treeCache as unknown as { regs: unknown }).regs === h?.entities) return this._treeCache.tree;
    const tree = this._buildTree();
    this._treeCache = { key, tree, regs: h?.entities } as typeof this._treeCache;
    return tree;
  }

  private _buildTree(): { id: string; name: string; devices: { id: string; name: string; ents: string[] }[] }[] {
    type Reg = { device_id?: string; area_id?: string; hidden?: boolean; hidden_by?: string; entity_category?: string };
    const h = (this._hass ?? {}) as unknown as {
      states: Record<string, { attributes: Record<string, unknown> }>;
      areas?: Record<string, { name: string }>;
      devices?: Record<string, { name?: string; name_by_user?: string; area_id?: string; entry_type?: string }>;
      entities?: Record<string, Reg>;
    };
    const q = this._areaQuery.trim().toLowerCase();
    const areas = h.areas ?? {};
    const devices = h.devices ?? {};
    const regs = h.entities ?? {};
    const helpers = /^(input_\w+|counter|timer|schedule|template|group|utility_meter|threshold|derivative|min_max)$/;
    const groups = new Map<string, { id: string; name: string; devices: Map<string, { id: string; name: string; ents: string[] }> }>();
    const add = (gid: string, gname: string, did: string, dname: string, e: string) => {
      let g = groups.get(gid);
      if (!g) groups.set(gid, (g = { id: gid, name: gname, devices: new Map() }));
      let d = g.devices.get(did);
      if (!d) g.devices.set(did, (d = { id: did, name: dname, ents: [] }));
      d.ents.push(e);
    };
    for (const e of Object.keys(h.states ?? {}).sort()) {
      const r = regs[e];
      if (r && (r.hidden || r.hidden_by || r.entity_category)) continue;
      const dev = r?.device_id ? devices[r.device_id] : undefined;
      const areaId = r?.area_id ?? dev?.area_id;
      const area = areaId ? areas[areaId] : undefined;
      const fname = String(h.states[e].attributes?.friendly_name ?? e);
      const dname = dev ? dev.name_by_user || dev.name || "Device" : "";
      if (q && ![e, fname, dname, area?.name ?? ""].some((x) => x.toLowerCase().includes(q))) continue;
      if (area) add(`area:${areaId}`, area.name, dev ? `dev:${r!.device_id}` : "dev:-", dname || "Other", e);
      else if (dev) add(dev.entry_type === "service" ? "un:services" : "un:devices", dev.entry_type === "service" ? "Unassigned: services" : "Unassigned: devices", `dev:${r!.device_id}`, dname, e);
      else if (helpers.test(e.split(".")[0])) add("un:helpers", "Unassigned: helpers", "dev:-", "", e);
      else add("un:entities", "Unassigned: entities", "dev:-", "", e);
    }
    const list = [...groups.values()].map((g) => ({ id: g.id, name: g.name, devices: [...g.devices.values()].sort((a, b) => a.name.localeCompare(b.name)) }));
    return list.sort((a, b) => (a.id.startsWith("un:") ? 1 : 0) - (b.id.startsWith("un:") ? 1 : 0) || a.name.localeCompare(b.name));
  }

  private _renderAddDialog(change: number): TemplateResult {
    const tab = this._addTab;
    return html`<div class="tabs add-tabs">
        <button class=${tab === "entity" ? "active" : ""} @click=${() => (this._addTab = "entity")}>By entity</button>
        <button class=${tab === "card" ? "active" : ""} @click=${() => (this._addTab = "card")}>By card</button>
      </div>
      ${tab === "entity" ? this._renderByEntity(change) : this._renderByCard(change)}`;
  }

  private _renderByCard(change: number): TemplateResult {
    const quick: [string, string][] = [
      ["tile", "Tile"], ["entity", "Entity"], ["entities", "Entities"], ["button", "Button"], ["glance", "Glance"], ["gauge", "Gauge"],
      ["sensor", "Sensor"], ["history-graph", "History graph"], ["picture", "Picture"], ["picture-entity", "Picture entity"],
      ["markdown", "Markdown"], ["clock", "Clock"], ["weather-forecast", "Weather"], ["thermostat", "Thermostat"], ["light", "Light"],
      ["media-control", "Media"], ["map", "Map"], ["iframe", "Web page"], ["vertical-stack", "Vertical stack"], ["horizontal-stack", "Horizontal stack"],
      ["grid", "Grid"], ["custom:layer-card", "Layer Card"],
    ];
    const pick = (type: string) => {
      const t = type.trim();
      if (!t) return;
      const ents = Object.keys(this._hass?.states ?? {});
      const base: Record<string, unknown> = { type: t };
      if (t === "custom:layer-card") base.layers = [];
      else if (t === "markdown") base.content = "New layer";
      else if (["vertical-stack", "horizontal-stack", "grid"].includes(t)) base.cards = [];
      else if (["tile", "entity", "button", "gauge", "sensor", "light", "thermostat", "media-control", "picture-entity", "weather-forecast"].includes(t) && ents.length) {
        const want: Record<string, string> = { light: "light.", thermostat: "climate.", "media-control": "media_player.", "weather-forecast": "weather.", gauge: "sensor.", sensor: "sensor.", "picture-entity": "camera." };
        base.entity = ents.find((e) => e.startsWith(want[t] ?? "")) ?? ents[0];
      } else if (["entities", "glance", "history-graph"].includes(t) && ents.length) base.entities = ents.slice(0, 3);
      this._useCards([base], change);
    };
    return html`<div class="by-card">
      <div class="quick-grid">${quick.map(([t, n]) => html`<button @click=${() => pick(t)}>${n}</button>`)}</div>
      <div class="pair">
        <input type="text" list="lc-custom-types" placeholder="Any card type, e.g. custom:mushroom-template-card" class="type-input"
          @keydown=${(e: KeyboardEvent) => e.key === "Enter" && pick((e.target as HTMLInputElement).value)} />
        <datalist id="lc-custom-types">
          ${(window.customCards ?? []).map((c) => html`<option value=${`custom:${String(c.type)}`}>${String(c.name ?? c.type)}</option>`)}
        </datalist>
        <button @click=${(e: Event) => pick(((e.target as HTMLElement).parentElement?.querySelector(".type-input") as HTMLInputElement)?.value ?? "")}>Use</button>
      </div>
      ${this._pickerReady && this.lovelace
        ? html`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${(e: CustomEvent) => {
              e.stopPropagation();
              if (e.detail?.config) this._useCards([e.detail.config], change);
            }}
          ></hui-card-picker>`
        : html`<div class="muted">Home Assistant's card gallery isn't available here; pick a type above.</div>`}
    </div>`;
  }

  private _renderByEntity(change: number): TemplateResult {
    // Home Assistant's own By entity picker, when this version of Home Assistant has loaded it.
    if (customElements.get("hui-suggestion-picker"))
      return html`<hui-suggestion-picker
        class="ha-suggest"
        .hass=${this._hass}
        @suggestion-picked=${(e: CustomEvent<{ config: Record<string, unknown> }>) => {
          e.stopPropagation();
          if (e.detail?.config) this._useCards([e.detail.config], change);
        }}
        @browse-cards=${(e: Event) => {
          e.stopPropagation();
          this._addTab = "card";
        }}
      ></hui-suggestion-picker>`;
    return this._renderOwnByEntity(change);
  }

  /** The same layout as Home Assistant's: a searchable area and device tree on the left, suggested cards for the picked entity on the right. */
  private _renderOwnByEntity(change: number): TemplateResult {
    const tree = this._entityTree();
    const st = this._hass?.states ?? {};
    const picked = this._picked[0];
    const openToggle = (k: string) => {
      const n = new Set(this._open);
      n.has(k) ? n.delete(k) : n.add(k);
      this._open = n;
    };
    const searching = !!this._areaQuery.trim();
    const sugg = picked ? this._suggestions([picked]) : [];
    const badge = (e: string) =>
      customElements.get("state-badge")
        ? html`<state-badge .hass=${this._hass} .stateObj=${st[e]}></state-badge>`
        : html`<span class="dot"></span>`;
    const name = (e: string) => String(st[e]?.attributes?.friendly_name ?? e);
    return html`<div class="by-entity">
      <div class="ent-side">
        <input type="search" class="ent-search" placeholder="Search entities" .value=${this._areaQuery}
          @input=${(e: Event) => (this._areaQuery = (e.target as HTMLInputElement).value)} />
        <div class="ent-tree">
          ${tree.length === 0 ? html`<div class="muted pad">No entities found.</div>` : nothing}
          ${tree.map((a) => {
            const open = searching || this._open.has(a.id);
            const count = a.devices.reduce((n, d) => n + d.ents.length, 0);
            return html`<div class="area">
              <button class="tree-row area-head" @click=${() => openToggle(a.id)}>
                <span class="chev ${open ? "open" : ""}">›</span><span class="tname">${a.name}</span><span class="count">${count}</span>
              </button>
              ${open
                ? a.devices.map((d) => {
                    const flat = d.id === "dev:-";
                    const dopen = searching || flat || this._open.has(`${a.id}|${d.id}`);
                    return html`${flat
                        ? nothing
                        : html`<button class="tree-row dev-head" @click=${() => openToggle(`${a.id}|${d.id}`)}>
                            <span class="chev ${dopen ? "open" : ""}">›</span><span class="tname">${d.name}</span><span class="count">${d.ents.length}</span>
                          </button>`}
                      ${dopen
                        ? d.ents.map(
                            (e) => html`<button class="tree-row ent ${flat ? "flat" : ""} ${picked === e ? "sel" : ""}" @click=${() => (this._picked = [e])}>
                              ${badge(e)}<span class="ent-text"><span class="tname">${name(e)}</span><span class="ent-id">${e}</span></span>
                            </button>`,
                          )
                        : nothing}`;
                  })
                : nothing}
            </div>`;
          })}
        </div>
      </div>
      <div class="suggest">
        ${picked
          ? html`<div class="picked">${badge(picked)}<div class="ent-text"><b>${name(picked)}</b><span class="ent-id">${picked}</span></div>
                <button class="link" @click=${() => (this._picked = [])}>✕</button></div>
              <div class="sec-title">Suggested cards</div>
              <div class="sugg-grid">
                ${sugg.map(
                  (sg) => html`<button class="sugg" @click=${() => this._useCards(sg.cards, change)}>
                    <div class="sugg-preview">${this._preview(sg.cards[0])}</div>
                    <div class="sugg-label">${sg.label}</div>
                  </button>`,
                )}
              </div>
              <div class="browse">Didn't find the card you want? <button class="link" @click=${() => (this._addTab = "card")}>Browse all cards</button></div>`
          : html`<div class="empty-sugg">
              <h3>Pick an entity</h3>
              <div class="muted">Choose an entity on the left to see cards that suit it.</div>
              <button class="link" @click=${() => (this._addTab = "card")}>Browse all cards</button>
            </div>`}
      </div>
    </div>`;
  }

  /** Swaps two layers' places in the list (keeps everything else). */
  private _swap(a: number, b: number): void {
    const layers = [...this._layers];
    [layers[a], layers[b]] = [layers[b], layers[a]];
    this._setLayers(layers);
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
    .popable {
      position: relative;
    }
    .popable > .pop-btn {
      position: absolute;
      top: -9px;
      right: 2px;
      z-index: 2;
      padding: 0 5px;
      font-size: 12px;
      opacity: 0.55;
    }
    .popable:hover > .pop-btn {
      opacity: 1;
    }
    .clip-base {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    .clip-btn:not(.on) {
      opacity: 0.35;
    }
    .clip-btn.on {
      color: var(--primary-color, #03a9f4);
    }
    .clip-mark {
      margin-right: 4px;
      color: var(--primary-color, #03a9f4);
      font-weight: 700;
    }
    .sec-out {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border: 1px dashed var(--divider-color, #ccc);
      border-radius: 6px;
      font-size: 12px;
      color: var(--secondary-text-color, #777);
    }
    .sec-out button {
      margin-left: auto;
    }
    .canvas-unit {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .canvas-unit > .pop-btn {
      position: absolute;
      right: 0;
      top: 0;
      z-index: 1;
    }
    .tabs .tab-gap {
      flex: 1;
    }
    .pop-btn {
      margin-left: auto;
      padding: 2px 8px;
      cursor: pointer;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 5px;
      background: var(--secondary-background-color, #f3f3f3);
      color: inherit;
      font-size: 14px;
      line-height: 1.2;
    }
    .panel-title {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .float {
      box-sizing: border-box;
      position: fixed;
      z-index: 50;
      display: flex;
      flex-direction: column;
      min-width: 260px;
      min-height: 120px;
      max-width: 96vw;
      max-height: 94vh;
      resize: both;
      overflow: hidden;
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      border: 1px solid #444;
    }
    .float-bar {
      flex: none;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px 6px 12px;
      background: #323232;
      color: #fff;
      cursor: move;
      user-select: none;
      touch-action: none;
    }
    .float-title {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 500;
    }
    .float-bar button {
      cursor: pointer;
      padding: 3px 8px;
      border-radius: 4px;
      border: 1px solid #222;
      background: #4a4a4a;
      color: #fff;
      font: inherit;
      font-size: 12px;
    }
    .float-body {
      flex: 1;
      overflow: auto;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .float-body > .panel {
      border: none;
      padding: 0;
    }
    .pic-field {
      display: flex;
      gap: 6px;
      align-items: flex-end;
    }
    .pic-field > label:first-child {
      flex: 1;
      min-width: 0;
    }
    .pic-field {
      flex-wrap: wrap;
    }
    .pic-entity {
      display: grid;
      gap: 6px;
      padding: 8px;
      margin-top: 4px;
      border-radius: 6px;
      background: var(--secondary-background-color, #f3f3f3);
    }
    .upload-error {
      color: var(--error-color, #db4437);
      font-size: 12px;
    }
    .upload-btn {
      flex: none;
      cursor: pointer;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--secondary-background-color, #f3f3f3);
      white-space: nowrap;
      font-size: 13px;
    }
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
    .layer-row .twisty {
      border: none;
      background: none;
      padding: 0 2px;
      cursor: pointer;
      color: inherit;
      font-size: 12px;
    }
    .layer-row .kind {
      display: inline-flex;
      width: 40px;
      justify-content: center;
      font-weight: 700;
      opacity: 0.8;
    }
    .layer-row.container .name {
      font-weight: 500;
    }
    .layout-note {
      padding: 6px 10px;
      border-radius: 6px;
      background: color-mix(in srgb, var(--lc-accent) 15%, transparent);
      font-size: 13px;
    }
    .layouts-row {
      align-items: center;
    }
    .card-bg-extra {
      border-left: 3px solid color-mix(in srgb, var(--lc-accent) 40%, transparent);
      padding-left: 10px;
    }
    .active-btn {
      background: var(--lc-accent) !important;
      color: #fff !important;
    }
    .primary-btn {
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      border: none;
      border-radius: 6px;
      padding: 6px 14px;
      cursor: pointer;
      font: inherit;
    }
    .stop-pos {
      flex: 0 0 auto;
      align-self: end;
    }
    .action-row {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      padding-top: 6px;
      margin-top: 6px;
    }
    .menu-back {
      position: fixed;
      inset: 0;
      z-index: 1000;
    }
    .ctx-menu {
      position: fixed;
      z-index: 1001;
      min-width: 210px;
      max-height: calc(100vh - 16px);
      overflow: auto;
      display: flex;
      flex-direction: column;
      padding: 4px;
      border-radius: 8px;
      background: #2b2b2b;
      color: #eee;
      border: 1px solid #444;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
      font-size: 13px;
    }
    .ctx-menu button {
      text-align: left;
      background: none;
      border: none;
      color: inherit;
      padding: 6px 12px;
      border-radius: 4px;
      cursor: pointer;
      font: inherit;
    }
    .ctx-menu button:hover:not(:disabled) {
      background: var(--lc-accent);
      color: #fff;
    }
    .ctx-menu button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .ctx-menu hr {
      border: none;
      border-top: 1px solid #444;
      margin: 4px 0;
      width: 100%;
    }
    .ctx-title {
      padding: 4px 12px 6px;
      color: #aaa;
      font-size: 12px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .modal-back {
      position: fixed;
      inset: 0;
      z-index: 2000;
      background: rgba(0, 0, 0, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .modal {
      width: min(1100px, 94vw);
      height: min(86vh, 900px);
      display: flex;
      flex-direction: column;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
      overflow: hidden;
    }
    .gallery {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 14px;
    }
    .design-tile {
      display: flex;
      flex-direction: column;
      gap: 6px;
      text-align: left;
      padding: 10px;
      border-radius: 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--secondary-background-color, #f5f5f5);
      color: inherit;
      cursor: pointer;
      font: inherit;
    }
    .design-tile:hover {
      border-color: var(--primary-color, #03a9f4);
    }
    .design-thumb {
      pointer-events: none;
      border-radius: 8px;
      overflow: hidden;
      background: #0002;
    }
    .design-form {
      display: grid;
      grid-template-columns: minmax(260px, 1fr) minmax(300px, 1.4fr);
      gap: 18px;
      align-items: start;
    }
    .design-fields {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .design-fields label {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .design-preview {
      pointer-events: none;
      border-radius: 10px;
      overflow: hidden;
    }
    .design-file {
      width: 100%;
    }
    button.link {
      background: none;
      border: none;
      color: var(--primary-color, #03a9f4);
      cursor: pointer;
      padding: 0;
      font: inherit;
    }
    .modal.share {
      width: min(760px, 94vw);
      height: auto;
      max-height: 86vh;
    }
    .modal-head {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      font-size: 16px;
    }
    .modal-head .spacer {
      flex: 1;
    }
    .modal-body {
      flex: 1;
      overflow: auto;
      padding: 12px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-height: 0;
    }
    .quick-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 6px;
    }
    .quick-grid button {
      padding: 10px 6px;
    }
    .by-entity {
      display: grid;
      grid-template-columns: 320px 1fr;
      gap: 0;
      flex: 1;
      min-height: 0;
      margin: -12px -16px;
    }
    .seg-row {
      display: flex;
      gap: 0;
      margin: 6px 0;
    }
    .seg-row button {
      flex: 1;
      padding: 4px 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: transparent;
      color: inherit;
      cursor: pointer;
      font: inherit;
    }
    .seg-row button:first-child {
      border-radius: 4px 0 0 4px;
    }
    .seg-row button:last-child {
      border-radius: 0 4px 4px 0;
    }
    .seg-row button.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: transparent;
    }
    .local-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 12px;
      margin: 6px 0;
    }
    hui-suggestion-picker.ha-suggest {
      flex: 1;
      min-height: 0;
      margin: -12px -16px;
    }
    .ent-side {
      display: flex;
      flex-direction: column;
      min-height: 0;
      border-right: 1px solid var(--divider-color, #e0e0e0);
    }
    .ent-search {
      margin: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--secondary-background-color, #f5f5f5);
      color: inherit;
      font: inherit;
    }
    .ent-tree,
    .suggest {
      overflow: auto;
      min-height: 0;
    }
    .ent-tree {
      padding: 0 8px 12px;
    }
    .suggest {
      padding: 16px;
    }
    .tree-row {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      border: none;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      padding: 6px 8px;
      border-radius: 8px;
      cursor: pointer;
    }
    .tree-row:hover {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    .tree-row .tname {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tree-row .count {
      font-size: 12px;
      opacity: 0.6;
    }
    .chev {
      display: inline-block;
      width: 12px;
      transition: transform 0.15s;
      opacity: 0.7;
    }
    .chev.open {
      transform: rotate(90deg);
    }
    .area-head {
      font-weight: 500;
    }
    .dev-head {
      padding-left: 24px;
    }
    .ent {
      padding-left: 40px;
    }
    .ent.flat {
      padding-left: 24px;
    }
    .ent.sel {
      background: color-mix(in srgb, var(--lc-accent) 18%, transparent);
    }
    .ent-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }
    .ent-id {
      font-size: 11px;
      opacity: 0.6;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dot {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: color-mix(in srgb, var(--lc-accent) 25%, transparent);
      flex: 0 0 auto;
    }
    .picked {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border-radius: 10px;
      background: var(--secondary-background-color, #f5f5f5);
    }
    .sec-title {
      margin: 16px 0 8px;
      font-size: 14px;
      font-weight: 500;
      opacity: 0.8;
    }
    .sugg-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 12px;
    }
    .sugg {
      display: flex;
      flex-direction: column;
      gap: 8px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      padding: 10px;
      cursor: pointer;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
    }
    .sugg:hover {
      border-color: var(--lc-accent);
      box-shadow: 0 0 0 1px var(--lc-accent);
    }
    .sugg-label {
      font-size: 13px;
      font-weight: 500;
      text-transform: capitalize;
    }
    .sugg-preview {
      pointer-events: none;
      max-height: 240px;
      overflow: hidden;
    }
    .browse {
      margin-top: 16px;
      opacity: 0.8;
    }
    .preview-wait {
      padding: 20px;
      text-align: center;
      opacity: 0.6;
    }
    .empty-sugg {
      padding: 60px 10px;
      text-align: center;
    }
    .pad {
      padding: 8px;
    }
    button.link {
      background: none;
      border: none;
      color: var(--lc-accent);
      cursor: pointer;
      padding: 0 4px;
      font: inherit;
    }
    .share-arrange {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }
    .choice {
      padding: 12px 6px;
      border-radius: 8px;
      cursor: pointer;
    }
    .choice.on {
      background: var(--lc-accent);
      color: #fff;
    }
    .member-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .member {
      display: grid;
      grid-template-columns: 1.2fr 2.4fr auto auto;
      gap: 8px;
      align-items: center;
      padding: 4px 0;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }
    .member.head {
      font-size: 12px;
      opacity: 0.7;
    }
    .member .show {
      display: flex;
      gap: 4px;
      align-items: center;
      flex-wrap: wrap;
    }
    .member .show input {
      min-width: 0;
      flex: 1;
    }
    .member .show input.small {
      flex: 0 0 60px;
    }
    .card-edit {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 16px;
      flex: 1;
      min-height: 0;
    }
    .card-edit-form {
      overflow: auto;
      min-height: 0;
    }
    .card-edit-preview {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-height: 0;
    }
    .cp-stage {
      flex: 1;
      overflow: auto;
      padding: 16px;
      border-radius: 10px;
      background: var(--primary-background-color, #f0f0f0);
      background-image: linear-gradient(45deg, rgba(127, 127, 127, 0.12) 25%, transparent 25%, transparent 75%, rgba(127, 127, 127, 0.12) 75%),
        linear-gradient(45deg, rgba(127, 127, 127, 0.12) 25%, transparent 25%, transparent 75%, rgba(127, 127, 127, 0.12) 75%);
      background-size: 20px 20px;
      background-position: 0 0, 10px 10px;
    }
    .cp-box {
      max-width: 100%;
      margin: 0 auto;
    }
    .cp-box > * {
      display: block;
      height: 100%;
    }
    @media (max-width: 800px) {
      .card-edit {
        grid-template-columns: 1fr;
      }
    }
    .card-type {
      margin-bottom: 6px;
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
