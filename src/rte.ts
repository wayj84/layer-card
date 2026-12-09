import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { GOOGLE_FONTS, ensureFonts, escapeHtml, isRich, sanitizeRich } from "./richtext";
import { parseExpr, renderTemplate } from "./template";
import { luminance, parseColor } from "./color";
import type { Hass } from "./types";
import { entitySelector, haSelector } from "./haselect";

/** "State — on", then each attribute with its current value, for a value picker. */
export function valueOptions(hass: Hass | undefined, id: string): [string, string][] {
  const st = hass?.states?.[id];
  if (!st) return [["", "State"]];
  const short = (v: unknown) => {
    const s = typeof v === "object" ? JSON.stringify(v) : String(v);
    return s.length > 40 ? `${s.slice(0, 40)}…` : s;
  };
  return [
    ["", `State — ${short(st.state)}`],
    ...Object.entries(st.attributes ?? {}).map(([k, v]) => [k, `${k} — ${short(v)}`] as [string, string]),
    ...(["last_changed", "last_updated"] as const)
      .filter((k) => (st as unknown as Record<string, unknown>)[k])
      .map((k) => [k, `${k === "last_changed" ? "Last changed" : "Last updated"} — ${short((st as unknown as Record<string, unknown>)[k])}`] as [string, string]),
  ];
}

interface Block {
  entity: string;
  attribute: string;
  round: string; // "" or digits
  unit: boolean;
  textCase: "" | "upper" | "lower" | "title";
  fallback: string;
  /** "" as it is, or a way to show it: ago, time, date, datetime, number (local digits). */
  show: string;
  /** Filters the menu has no setting for, kept as they are. */
  extra: string[];
}

function toExpr(b: Block): string {
  const f: string[] = [];
  if (b.show === "number") f.push(b.round !== "" ? `number(${b.round})` : "number");
  else if (b.round !== "") f.push(`round(${b.round})`);
  if (b.show && b.show !== "number") f.push(b.show);
  f.push(...b.extra);
  if (b.unit) f.push("unit");
  if (b.textCase) f.push(b.textCase);
  if (b.fallback) f.push(`default('${b.fallback.replace(/'/g, "’")}')`);
  return [`${b.entity}${b.attribute ? `.${b.attribute}` : ""}`, ...f].join(" | ");
}

function fromExpr(expr: string): Block {
  const p = parseExpr(expr);
  const b: Block = { entity: p?.entity ?? "", attribute: p?.attribute ?? "", round: "", unit: false, textCase: "", fallback: "", show: "", extra: [] };
  for (const f of p?.filters ?? []) {
    const m = /^(\w+)(?:\((.*)\))?$/.exec(f);
    if (!m) continue;
    const arg = (m[2] ?? "").trim().replace(/^['"]|['"]$/g, "");
    if (m[1] === "round") b.round = arg || "0";
    else if (m[1] === "unit") b.unit = true;
    else if (m[1] === "upper" || m[1] === "lower" || m[1] === "title") b.textCase = m[1];
    else if (m[1] === "default") b.fallback = arg;
    else if (m[1] === "number") {
      b.show = "number";
      if (arg) b.round = arg;
    } else if (["ago", "time", "date", "datetime"].includes(m[1]) && !arg) b.show = m[1];
    else b.extra.push(f);
  }
  return b;
}

/** Editor HTML for stored content: lines as divs, values as blocks. */
function toEditorHtml(content: string): string {
  const body = isRich(content)
    ? sanitizeRich(content)
    : content.split("\n").map((line) => `<div>${escapeHtml(line) || "<br>"}</div>`).join("");
  return body.replace(/\{\{\s*(.+?)\s*\}\}/g, (_m, expr: string) => {
    const e = expr.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    return `<span class="chip" contenteditable="false" data-expr="${escapeHtml(e)}"></span>`;
  });
}

/** Stored content from the editor: plain text when nothing is formatted, otherwise the safe rich subset. */
function fromEditor(root: HTMLElement): string {
  const rich = sanitizeRich(root.innerHTML);
  if (/<(b|strong|i|em|u|s|strike|span)\b|style=/i.test(rich)) return rich;
  // Nothing formatted: keep it as plain lines.
  const box = document.createElement("div");
  box.innerHTML = rich;
  const lines: string[] = [];
  let cur = "";
  for (const n of [...box.childNodes]) {
    if (n.nodeName === "DIV") {
      if (cur) lines.push(cur);
      cur = "";
      lines.push((n as HTMLElement).innerHTML.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&nbsp;/g, " "));
    } else if (n.nodeName === "BR") {
      lines.push(cur);
      cur = "";
    } else cur += n.textContent ?? "";
  }
  if (cur) lines.push(cur);
  const plain = lines.join("\n").replace(/\u00a0/g, " ");
  // Typed text that looks like tags must stay escaped, so keep the rich form then.
  return isRich(plain) ? rich : plain;
}

const SIZES = [10, 12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 64, 80, 96, 128, 160, 200];

/**
 * Word-processor style text editor: select text and format it, values from entities show as blocks that can be
 * clicked to change. Fires "content-changed" with the stored text.
 */
export class LayerCardRte extends LitElement {
  static properties = {
    content: { attribute: false },
    hass: { attribute: false },
    entityIds: { attribute: false },
    baseFont: { attribute: false },
    baseColor: { attribute: false },
    inline: { type: Boolean, reflect: true },
    boxStyle: { attribute: false },
    textCss: { attribute: false },
    selectAll: { attribute: false },
    _source: { state: true },
    _block: { state: true },
    _fonts: { state: true },
    _fontQuery: { state: true },
  };

  content = "";
  hass?: Hass;
  entityIds: string[] = [];
  baseFont?: string;
  baseColor?: string;
  /** On the canvas: the text box itself is edited, in the layer's own look, with the toolbar floating above. */
  inline = false;
  /** Inline: size and placement of the editable box (it is scaled and rotated like the layer). */
  boxStyle = "";
  /** Inline: the layer's text styles (font, size, colour, alignment…). */
  textCss = "";
  /** Inline: select all the text when it opens (a new text layer), else put the caret at the end. */
  selectAll = false;
  private _source = false;
  private _focused = false;
  /** The value block being edited (or inserted, when el is undefined). */
  private _block?: { el?: HTMLElement; b: Block; top: number; at?: Range };
  private _fonts = false;
  private _fontQuery = "";
  private _last?: string;
  private _range?: Range;
  private _timer?: number;

  private get _root(): HTMLElement | null {
    return this.renderRoot?.querySelector(".rt") ?? null;
  }

  private _selection(): Selection | null {
    const sr = this.shadowRoot as unknown as { getSelection?: () => Selection | null };
    return sr?.getSelection?.() ?? document.getSelection();
  }

  private _saveRange = (): void => {
    const sel = this._selection();
    const root = this._root;
    if (!sel || !sel.rangeCount || !root) return;
    const r = sel.getRangeAt(0);
    if (root.contains(r.commonAncestorContainer)) this._range = r.cloneRange();
  };

  private _restoreRange(): void {
    const root = this._root;
    if (!root) return;
    root.focus();
    const sel = this._selection();
    if (sel && this._range) {
      sel.removeAllRanges();
      sel.addRange(this._range);
    }
  }

  protected updated(changed: PropertyValues): void {
    const root = this._root;
    if (root && !this._source && this.content !== this._last) {
      this._last = this.content;
      root.innerHTML = toEditorHtml(this.content ?? "");
    }
    if (root && (changed.has("hass") || changed.has("content"))) this._labelBlocks();
    if (root && this.inline && !this._focused) {
      this._focused = true;
      root.focus();
      const sel = this._selection();
      const r = document.createRange();
      r.selectNodeContents(root);
      if (!this.selectAll) r.collapse(false);
      sel?.removeAllRanges();
      sel?.addRange(r);
    }
  }

  /** A value or font window is open (Esc closes that first). */
  get popupOpen(): boolean {
    return !!this._block || this._fonts;
  }

  closePopup(): void {
    this._block = undefined;
    this._fonts = false;
  }

  /** Saves what was typed now (the inline box is about to close). */
  flush(): void {
    clearTimeout(this._timer);
    if (!this._source) this._emit();
  }

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("selectionchange", this._saveRange);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("selectionchange", this._saveRange);
  }

  /** Shows each block's entity, value name and live value. */
  private _labelBlocks(): void {
    for (const el of this._root?.querySelectorAll<HTMLElement>(".chip") ?? []) {
      const expr = el.dataset.expr ?? "";
      const b = fromExpr(expr);
      const name = (this.hass?.states?.[b.entity]?.attributes?.friendly_name as string | undefined) ?? b.entity;
      const val = renderTemplate(`{{ ${expr} }}`, this.hass) || "—";
      if (el.textContent !== val) el.textContent = val;
      el.title = `${name} · ${b.attribute || "state"}\n{{ ${expr} }}\nClick to change`;
    }
  }

  private _emit(): void {
    const root = this._root;
    if (!root) return;
    const out = fromEditor(root);
    this._last = out;
    this.dispatchEvent(new CustomEvent("content-changed", { detail: out }));
  }

  private _changed = (): void => {
    clearTimeout(this._timer);
    this._timer = window.setTimeout(() => this._emit(), 250);
  };

  /** Value blocks inside the saved selection. */
  private _chipsInRange(): HTMLElement[] {
    const r = this._range;
    const root = this._root;
    if (!r || !root) return [];
    return [...root.querySelectorAll<HTMLElement>(".chip")].filter((c) => r.intersectsNode(c));
  }

  /** The span that carries a value block's own formatting (made when needed). */
  private _chipWrap(c: HTMLElement): HTMLElement {
    const p = c.parentElement;
    if (p && p.tagName === "SPAN" && p !== this._root && p.childNodes.length === 1) return p;
    const w = document.createElement("span");
    c.replaceWith(w);
    w.appendChild(c);
    return w;
  }

  /**
   * The browser's editing commands skip value blocks (they can't be edited inside), so the same formatting is
   * put on a span around each selected block.
   */
  /** Whether every selected block already has a toggle format (bold, italic, underline, strike). */
  private _chipsOn(chips: HTMLElement[], name: string): boolean {
    if (!chips.length) return false;
    const test: Record<string, (cs: CSSStyleDeclaration) => boolean> = {
      bold: (cs) => Number(cs.fontWeight) >= 600,
      italic: (cs) => cs.fontStyle === "italic",
    };
    if (name === "underline" || name === "strikeThrough") {
      const line = name === "underline" ? "underline" : "line-through";
      return chips.every((c) => this._decoOf(c).has(line));
    }
    const t = test[name];
    return !!t && chips.every((c) => t(getComputedStyle(c)));
  }

  /** Lines drawn through a block: text decoration doesn't inherit, it is drawn by the block or its parents. */
  private _decoOf(c: HTMLElement): Set<string> {
    const out = new Set<string>();
    for (let el: HTMLElement | null = c; el && el !== this._root; el = el.parentElement)
      for (const x of (getComputedStyle(el).textDecorationLine || "").split(" ")) if (x && x !== "none") out.add(x);
    return out;
  }

  /**
   * The browser's editing commands skip value blocks (they can't be edited inside), so the same formatting is
   * put on a span around each selected block. `wasOn` is whether the blocks had the toggle format before.
   */
  private _formatChips(chips: HTMLElement[], name: string, value?: string, wasOn = false): void {
    if (!chips.length) return;
    const deco = (line: string) => {
      for (const c of chips) {
        const w = this._chipWrap(c);
        const own = new Set((w.style.textDecorationLine || "").split(" ").filter((x) => x && x !== "none"));
        if (wasOn) {
          own.delete(line);
          // A line drawn by a parent can't be cancelled inside it: lift the block out of that parent.
          for (let p = w.parentElement; p && p !== this._root && p.tagName === "SPAN"; p = w.parentElement) {
            if (!(getComputedStyle(p).textDecorationLine || "").includes(line)) break;
            const after = p.cloneNode(false) as HTMLElement;
            while (w.nextSibling) after.appendChild(w.nextSibling);
            p.after(w);
            if (after.childNodes.length) w.after(after);
            if (!p.childNodes.length) p.remove();
            // The lifted block keeps the parent's other styles.
            for (const k of ["fontWeight", "fontStyle", "fontFamily", "fontSize", "color"] as const)
              if (p.style[k] && !w.style[k]) w.style[k] = p.style[k];
            const rest = (p.style.textDecorationLine || "").split(" ").filter((x) => x && x !== "none" && x !== line);
            rest.forEach((x) => own.add(x));
          }
        } else own.add(line);
        w.style.textDecorationLine = own.size ? [...own].join(" ") : "";
      }
    };
    switch (name) {
      case "bold":
        for (const c of chips) this._chipWrap(c).style.fontWeight = wasOn ? "normal" : "bold";
        break;
      case "italic":
        for (const c of chips) this._chipWrap(c).style.fontStyle = wasOn ? "normal" : "italic";
        break;
      case "underline":
        deco("underline");
        break;
      case "strikeThrough":
        deco("line-through");
        break;
      case "foreColor":
        for (const c of chips) this._chipWrap(c).style.color = value ?? "";
        break;
      case "fontName":
        for (const c of chips) this._chipWrap(c).style.fontFamily = value === "inherit" ? "" : value ?? "";
        break;
      case "fontSize":
        for (const c of chips) this._chipWrap(c).style.fontSize = value ?? "";
        break;
      case "removeFormat":
        for (const c of chips) {
          const p = c.parentElement;
          if (p && p.tagName === "SPAN" && p !== this._root && p.childNodes.length === 1) p.replaceWith(c);
        }
        break;
    }
  }

  /** With nothing selected, formatting applies to all the text. */
  private _targetAll(): void {
    const root = this._root;
    if (!root) return;
    const r = this._range;
    if (r && !r.collapsed && root.contains(r.commonAncestorContainer)) return;
    const all = document.createRange();
    all.selectNodeContents(root);
    this._range = all;
  }

  private _cmd(name: string, value?: string): void {
    this._targetAll();
    this._restoreRange();
    const chips = this._chipsInRange();
    // Decided before the command runs: removing bold from the text also changes what the blocks inherit.
    const wasOn = this._chipsOn(chips, name);
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand(name, false, value);
    this._formatChips(chips, name, value, wasOn);
    this._saveRange();
    this._emit();
  }

  private _fontSize(px: number): void {
    this._targetAll();
    this._restoreRange();
    const chips = this._chipsInRange();
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand("fontSize", false, "7");
    const root = this._root;
    root?.querySelectorAll<HTMLElement>('[style*="xxx-large"]').forEach((el) => (el.style.fontSize = `${px}px`));
    root?.querySelectorAll<HTMLElement>('font[size="7"]').forEach((el) => {
      const s = document.createElement("span");
      s.style.fontSize = `${px}px`;
      while (el.firstChild) s.appendChild(el.firstChild);
      el.replaceWith(s);
    });
    this._formatChips(chips, "fontSize", `${px}px`);
    this._emit();
  }

  /** Aligns whole paragraphs (each line you started with Enter), value blocks included. */
  private _align(a: "left" | "center" | "right"): void {
    const root = this._root;
    if (!root) return;
    this._restoreRange();
    const r = this._range;
    const hit = [...root.childNodes].filter((n) => (r ? r.intersectsNode(n) : false));
    // Loose text and blocks at the top become paragraphs first, split where there are line breaks.
    let run: HTMLElement | undefined;
    for (const n of [...root.childNodes]) {
      if (n.nodeName === "DIV") {
        run = undefined;
        continue;
      }
      if (n.nodeName === "BR") {
        if (!run) {
          run = document.createElement("div");
          n.before(run);
        }
        n.remove();
        run = undefined;
        continue;
      }
      if (!run) {
        run = document.createElement("div");
        n.before(run);
      }
      run.appendChild(n);
    }
    let blocks = [...new Set(hit.map((n) => (n.parentNode === root ? n : n.parentNode)).filter((n): n is HTMLElement => !!n && n.nodeName === "DIV"))];
    if (!blocks.length && root.lastElementChild) blocks = [root.lastElementChild as HTMLElement];
    for (const b of blocks) {
      b.style.textAlign = a;
      b.querySelectorAll<HTMLElement>("[style]").forEach((el) => el.style.removeProperty("text-align"));
    }
    this._emit();
  }

  private _font(name: string): void {
    this._fonts = false;
    if (name) ensureFonts([name]);
    if (!name) this._cmd("fontName", "inherit");
    else this._cmd("fontName", /\s/.test(name) ? `'${name}'` : name);
  }

  private _openBlock(el?: HTMLElement): void {
    const top = el ? el.offsetTop + el.offsetHeight + 46 : 46;
    this._block = { el, at: this._range?.cloneRange(), b: el ? fromExpr(el.dataset.expr ?? "") : { entity: "", attribute: "", round: "", unit: false, textCase: "", fallback: "", show: "", extra: [] }, top };
  }

  private _applyBlock(): void {
    const blk = this._block;
    if (!blk || !blk.b.entity) return;
    const expr = toExpr(blk.b);
    if (blk.el) blk.el.dataset.expr = expr;
    else {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.contentEditable = "false";
      chip.dataset.expr = expr;
      const root = this._root!;
      root.focus();
      let r = blk.at;
      if (!r || !root.contains(r.commonAncestorContainer)) {
        r = document.createRange();
        r.selectNodeContents(root.lastElementChild ?? root);
        r.collapse(false);
      }
      r.deleteContents();
      const space = document.createTextNode(" ");
      r.insertNode(space);
      r.insertNode(chip);
      const before = chip.previousSibling;
      if (before && (before.nodeType !== 3 || /\S$/.test(before.textContent ?? ""))) chip.before(document.createTextNode(" "));
      r.setStartAfter(space);
      r.collapse(true);
      const sel = this._selection();
      sel?.removeAllRanges();
      sel?.addRange(r);
    }
    this._block = undefined;
    this._labelBlocks();
    this._emit();
  }

  private _removeBlock(): void {
    this._block?.el?.remove();
    this._block = undefined;
    this._emit();
  }

  private _renderBlockMenu() {
    const blk = this._block!;
    const b = blk.b;
    const set = (p: Partial<Block>) => (this._block = { ...blk, b: { ...b, ...p } });
    const preview = b.entity ? renderTemplate(`{{ ${toExpr(b)} }}`, this.hass) : "";
    return html`<div class="pop" @mousedown=${(e: Event) => e.stopPropagation()}>
      ${this.inline ? html`<div class="dlg-title">${blk.el ? "Change the value" : "Insert a value"}</div>` : nothing}
      ${haSelector(this.hass, entitySelector(), b.entity || undefined, (v) => set({ entity: typeof v === "string" ? v : "", attribute: "" }), {
        label: "Entity",
        fallback: () => html`<label>Entity <input list="rte-ents" .value=${b.entity} placeholder="Search entities…"
            @change=${(e: Event) => set({ entity: (e.target as HTMLInputElement).value.trim(), attribute: "" })} /></label>
          <datalist id="rte-ents">${this.entityIds.map((id) => html`<option value=${id}>${(this.hass?.states?.[id]?.attributes?.friendly_name as string) ?? ""}</option>`)}</datalist>`,
      })}
      <label>Value <select @change=${(e: Event) => set({ attribute: (e.target as HTMLSelectElement).value })}>
        ${valueOptions(this.hass, b.entity).map(([k, t]) => html`<option value=${k} ?selected=${b.attribute === k}>${t}</option>`)}
      </select></label>
      <label>Show as <select @change=${(e: Event) => set({ show: (e.target as HTMLSelectElement).value })}>
        ${[["", "As it is"], ["number", "Number in your language (1,234.5)"], ["ago", "How long ago (5 minutes ago)"], ["time", "Time"], ["date", "Date"], ["datetime", "Date and time"]].map(
          ([v, t]) => html`<option value=${v} ?selected=${b.show === v}>${t}</option>`,
        )}
      </select></label>
      <div class="grid2">
        <label>Round <select @change=${(e: Event) => set({ round: (e.target as HTMLSelectElement).value })}>
          ${[["", "As is"], ["0", "Whole number"], ["1", "1 decimal"], ["2", "2 decimals"]].map(([v, t]) => html`<option value=${v} ?selected=${b.round === v}>${t}</option>`)}
        </select></label>
        <label>Case <select @change=${(e: Event) => set({ textCase: (e.target as HTMLSelectElement).value as Block["textCase"] })}>
          ${[["", "As is"], ["upper", "UPPER"], ["lower", "lower"], ["title", "Title Case"]].map(([v, t]) => html`<option value=${v} ?selected=${b.textCase === v}>${t}</option>`)}
        </select></label>
      </div>
      <label class="check"><input type="checkbox" .checked=${b.unit} @change=${(e: Event) => set({ unit: (e.target as HTMLInputElement).checked })} /> Add the unit (°C, W, %…)</label>
      <label>When it has no value, show <input type="text" .value=${b.fallback} placeholder="nothing"
        @change=${(e: Event) => set({ fallback: (e.target as HTMLInputElement).value })} /></label>
      <div class="muted">Shows: <b>${preview || "—"}</b></div>
      <div class="row">
        <button class="primary" ?disabled=${!b.entity} @click=${() => this._applyBlock()}>${blk.el ? "Done" : "Insert"}</button>
        ${blk.el ? html`<button @click=${() => this._removeBlock()}>Remove</button>` : nothing}
        <button @click=${() => (this._block = undefined)}>Cancel</button>
      </div>
    </div>`;
  }

  private _renderFonts() {
    const q = this._fontQuery.toLowerCase();
    const list = GOOGLE_FONTS.filter((f) => !q || f.toLowerCase().includes(q));
    return html`<div class="pop fonts" @mousedown=${(e: Event) => e.stopPropagation()}>
      ${this.inline ? html`<div class="dlg-title">Font</div>` : nothing}
      <input type="text" placeholder="Search, or type any Google Font name" .value=${this._fontQuery}
        @input=${(e: Event) => (this._fontQuery = (e.target as HTMLInputElement).value)}
        @keydown=${(e: KeyboardEvent) => e.key === "Enter" && this._fontQuery.trim() && this._font(this._fontQuery.trim())} />
      <div class="font-list">
        <button class="font-item" @click=${() => this._font("")}>Default font</button>
        ${list.map((f) => html`<button class="font-item" style="font-family:'${f}'" @click=${() => this._font(f)}>${f}</button>`)}
        ${this._fontQuery.trim() && !list.some((f) => f.toLowerCase() === q)
          ? html`<button class="font-item" style="font-family:'${this._fontQuery.trim()}'" @click=${() => this._font(this._fontQuery.trim())}>Use “${this._fontQuery.trim()}”</button>`
          : nothing}
      </div>
      <div class="muted">Google Fonts load from the internet on each device.</div>
    </div>`;
  }

  protected render() {
    const keep = (e: Event) => e.preventDefault(); // toolbar buttons keep the text selection
    const btn = (label: string, title: string, fn: () => void, cls = "") =>
      html`<button class="tb ${cls}" title=${title} @mousedown=${keep} @click=${fn}>${label}</button>`;
    const light = this.baseColor ? luminance(parseColor(this.baseColor) ?? [0, 0, 0, 1]) > 0.6 : false;
    return html`
      <div class="toolbar">
        ${btn("B", "Bold", () => this._cmd("bold"), "b")}
        ${btn("I", "Italic", () => this._cmd("italic"), "i")}
        ${btn("U", "Underline", () => this._cmd("underline"), "u")}
        ${btn("S", "Strikethrough", () => this._cmd("strikeThrough"), "s")}
        <span class="sep"></span>
        <button class="tb font-btn" title="Font" @mousedown=${keep} @click=${() => {
          this._fonts = !this._fonts;
          if (this._fonts) ensureFonts(GOOGLE_FONTS);
        }}>Font ▾</button>
        <select class="tb" title="Size" @change=${(e: Event) => {
          const v = Number((e.target as HTMLSelectElement).value);
          (e.target as HTMLSelectElement).value = "";
          if (v) this._fontSize(v);
        }}><option value="">Size</option>${SIZES.map((n) => html`<option value=${n}>${n}px</option>`)}</select>
        <label class="tb colour" title="Colour" @mousedown=${() => this._saveRange()}>A<input type="color"
          @input=${(e: Event) => this._cmd("foreColor", (e.target as HTMLInputElement).value)} /></label>
        <span class="sep"></span>
        ${btn("⟸", "Align the paragraph left", () => this._align("left"))}
        ${btn("≡", "Centre the paragraph", () => this._align("center"))}
        ${btn("⟹", "Align the paragraph right", () => this._align("right"))}
        <span class="sep"></span>
        ${btn("＋ Value", "Insert a value from an entity", () => this._openBlock(), "value")}
        ${btn("⌫", "Clear formatting", () => this._cmd("removeFormat"))}
        <button class="tb src ${this._source ? "on" : ""}" title="Edit the source" @click=${() => {
          this._source = !this._source;
          this._last = undefined;
        }}>&lt;/&gt;</button>
      </div>
      ${this._source
        ? html`<textarea class="source" rows="5" .value=${this.content ?? ""}
            @input=${(e: Event) => this.dispatchEvent(new CustomEvent("content-changed", { detail: (e.target as HTMLTextAreaElement).value }))}></textarea>`
        : html`<div class="rt ${light ? "dark" : ""}" contenteditable="true" spellcheck="false"
            style=${this.inline ? `${this.textCss};${this.boxStyle}` : this.baseFont ? `font-family:${this.baseFont}` : ""}
            @input=${this._changed} @blur=${() => this._emit()} @keyup=${this._saveRange} @mouseup=${this._saveRange}
            @click=${(e: Event) => {
              const chip = (e.target as HTMLElement).closest?.(".chip") as HTMLElement | null;
              if (chip) this._openBlock(chip);
            }}></div>`}
      ${this.inline && (this._fonts || this._block)
        ? html`<div class="dlg-back" @mousedown=${(e: Event) => {
            e.preventDefault();
            this.closePopup();
          }}></div>`
        : nothing}
      ${this._fonts ? this._renderFonts() : nothing}
      ${this._block ? this._renderBlockMenu() : nothing}
    `;
  }

  static styles = css`
    :host {
      display: block;
      position: relative;
    }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 3px;
      align-items: center;
      margin-bottom: 4px;
    }
    .tb {
      min-width: 28px;
      height: 28px;
      padding: 0 6px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 5px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      box-sizing: border-box;
    }
    /* On the canvas: the box is the layer itself; the toolbar floats above it. */
    :host([inline]) .toolbar {
      position: absolute;
      bottom: 100%;
      left: 0;
      margin-bottom: 10px;
      flex-wrap: nowrap;
      padding: 4px;
      border-radius: 10px;
      background: #2b2b2b;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      white-space: nowrap;
      z-index: 2;
    }
    :host([inline]) .tb {
      background: #3a3a3a;
      border-color: #4a4a4a;
      color: #eee;
    }
    :host([inline]) .tb.value {
      background: #0d47a1;
      border-color: #1976d2;
      color: #fff;
    }
    :host([inline]) .sep {
      background: #555;
    }
    :host([inline]) .rt {
      position: absolute;
      min-height: 0;
      max-height: none;
      overflow: visible;
      border: none;
      border-radius: 0;
      padding: 0;
      background: transparent;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      outline: 1px dashed rgba(3, 169, 244, 0.9);
      outline-offset: 2px;
      caret-color: #03a9f4;
    }
    :host([inline]) .rt:focus {
      border: none;
    }
    /* On the canvas, the value and font windows are dialogs in the middle of the screen, never off it. */
    :host([inline]) .pop {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: min(420px, 92vw);
      max-height: 84vh;
      overflow: auto;
      margin: 0;
      padding: 16px;
      z-index: 11;
      box-sizing: border-box;
      background: #2b2b2b;
      color: #e0e0e0;
      border-color: #444;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
    }
    :host([inline]) .pop input,
    :host([inline]) .pop select {
      background: #1f1f1f;
      color: #e0e0e0;
      border: 1px solid #444;
      border-radius: 6px;
    }
    :host([inline]) .pop option {
      background: #1f1f1f;
      color: #e0e0e0;
    }
    :host([inline]) .pop button:not(.primary):not(.font-item) {
      background: #3a3a3a;
      color: #e0e0e0;
      border: 1px solid #4a4a4a;
      border-radius: 5px;
    }
    .dlg-back {
      position: fixed;
      inset: 0;
      z-index: 10;
      background: rgba(0, 0, 0, 0.35);
    }
    .dlg-title {
      font-weight: 600;
      font-size: 15px;
      margin-bottom: 4px;
    }
    :host([inline]) .source {
      position: absolute;
      top: 0;
      left: 0;
      width: 320px;
    }
    .tb.b { font-weight: 700; }
    .tb.i { font-style: italic; }
    .tb.u { text-decoration: underline; }
    .tb.s { text-decoration: line-through; }
    .tb.value { background: #e3f2fd; border-color: #90caf9; color: #0d47a1; }
    .tb.on { background: #e3f2fd; color: #0d47a1; }
    select.tb option { background: var(--card-background-color, #fff); color: var(--primary-text-color, #222); }
    .colour {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      font-weight: 700;
    }
    .colour input {
      width: 18px;
      height: 18px;
      padding: 0;
      border: none;
      background: none;
    }
    .sep {
      width: 1px;
      height: 20px;
      background: var(--divider-color, #ccc);
      margin: 0 2px;
    }
    .rt {
      min-height: 80px;
      max-height: 320px;
      overflow: auto;
      padding: 8px 10px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: #fff;
      color: #222;
      font-size: 16px;
      line-height: 1.35;
      outline: none;
      white-space: pre-wrap;
    }
    .rt.dark {
      background: #2b2b2b;
      color: #f5f5f5;
    }
    .rt:focus {
      border-color: var(--primary-color, #03a9f4);
    }
    .chip {
      display: inline;
      padding: 0 3px;
      border-radius: 4px;
      background: rgba(30, 136, 229, 0.18);
      box-shadow: inset 0 0 0 1px rgba(30, 136, 229, 0.7);
      cursor: pointer;
      user-select: none;
      white-space: nowrap;
    }
    .chip::before {
      content: "⚡";
      font-size: 0.7em;
      margin-right: 1px;
      opacity: 0.7;
    }
    .source {
      width: 100%;
      box-sizing: border-box;
      font-family: monospace;
      font-size: 12px;
    }
    .pop {
      margin-top: 6px;
      border: 1px solid var(--divider-color, #ccc);
      display: grid;
      gap: 6px;
      padding: 10px;
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.3);
    }
    .pop label {
      display: grid;
      gap: 2px;
      font-size: 12px;
    }
    .pop label.check {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .pop input[type="text"],
    .pop input:not([type]),
    .pop select {
      padding: 5px;
      font: inherit;
    }
    .grid2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }
    .row {
      display: flex;
      gap: 6px;
    }
    .row button {
      padding: 5px 12px;
      cursor: pointer;
    }
    .row .primary {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border: none;
      border-radius: 5px;
    }
    .muted {
      font-size: 12px;
      opacity: 0.7;
    }
    .fonts .font-list {
      max-height: 260px;
      overflow: auto;
      display: grid;
    }
    .font-item {
      text-align: left;
      padding: 6px 8px;
      font-size: 18px;
      border: none;
      background: none;
      cursor: pointer;
      color: inherit;
    }
    .font-item:hover {
      background: rgba(127, 127, 127, 0.15);
    }
  `;
}

if (!customElements.get("layer-card-rte")) customElements.define("layer-card-rte", LayerCardRte);
