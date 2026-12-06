import { LitElement, css, html, nothing } from "lit";

/**
 * A graphical icon picker: a searchable grid of every Material Design icon (the mdi: icons Home Assistant
 * uses) and a tab of emoji. Icon names come from the @mdi/svg package's list on jsDelivr, loaded once.
 */
const LIST = "https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/mdi-icons.txt";
const META = "https://cdn.jsdelivr.net/npm/@mdi/svg@7/meta.json";

interface MdiIcon {
  name: string;
  words: string;
}

let iconList: Promise<MdiIcon[]> | undefined;

/** Every icon's name and search words: a small list kept in this repository, or the full one from @mdi/svg. */
function loadIcons(): Promise<MdiIcon[]> {
  iconList ??= fetch(LIST)
    .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
    .then((t) =>
      t.split("\n").filter(Boolean).map((line) => {
        const [name, words = ""] = line.split("|");
        return { name, words: `${name} ${words}`.toLowerCase() };
      }),
    )
    .catch(() =>
      fetch(META)
        .then((r) => r.json())
        .then((list: { name: string; aliases?: string[]; tags?: string[] }[]) =>
          list.map((i) => ({ name: i.name, words: [i.name, ...(i.aliases ?? []), ...(i.tags ?? [])].join(" ").toLowerCase() })),
        ),
    )
    .catch(() => {
      iconList = undefined;
      return [];
    });
  return iconList;
}

export const EMOJI: [string, string][] = [
  ["💡", "light bulb lamp"], ["🔆", "bright"], ["🌙", "moon night"], ["☀️", "sun day"], ["⭐", "star favourite"], ["🔥", "fire heat"],
  ["❄️", "snow cold cool"], ["🌡️", "thermometer temperature"], ["💧", "water drop humidity"], ["🌧️", "rain"], ["⛅", "cloud weather"], ["🌬️", "wind fan"],
  ["🏠", "home house"], ["🛋️", "sofa lounge living"], ["🛏️", "bed bedroom"], ["🛁", "bath bathroom"], ["🚿", "shower"], ["🍳", "kitchen cooking"],
  ["🧺", "laundry"], ["🚪", "door"], ["🪟", "window blind"], ["🔒", "lock locked"], ["🔓", "unlock unlocked"], ["🔑", "key"],
  ["🚗", "car garage"], ["🚲", "bike"], ["🌳", "garden tree"], ["🌱", "plant"], ["🏊", "pool"], ["🐶", "dog pet"], ["🐱", "cat pet"],
  ["📺", "tv television"], ["🎵", "music note"], ["🎧", "headphones"], ["🔊", "speaker volume loud"], ["🔇", "mute"], ["▶️", "play"],
  ["⏸️", "pause"], ["⏹️", "stop"], ["⏭️", "next"], ["⏮️", "previous"], ["🎬", "movie film"], ["🎮", "game"], ["📷", "camera"],
  ["🔔", "bell doorbell alert"], ["🚨", "alarm siren"], ["🛡️", "security shield"], ["👀", "motion eyes"], ["🚶", "walk person motion"],
  ["⚡", "power energy electricity"], ["🔋", "battery"], ["🔌", "plug socket"], ["☕", "coffee"], ["🍽️", "dinner"], ["🧹", "clean vacuum"],
  ["⏰", "alarm clock time"], ["📅", "calendar"], ["✅", "done check"], ["❌", "cross off"], ["⚙️", "settings"], ["❤️", "heart love"],
  ["👍", "thumbs up"], ["😴", "sleep"], ["🎉", "party"], ["🌅", "sunrise morning"], ["🌇", "sunset evening"], ["🗑️", "bin rubbish trash"],
  ["📦", "package delivery"], ["✉️", "mail post"], ["🧊", "fridge ice"], ["🌀", "fan spin"], ["💨", "air"], ["🪴", "pot plant"],
];

export class LayerCardIconPicker extends LitElement {
  static properties = {
    value: {},
    label: {},
    _open: { state: true },
    _q: { state: true },
    _tab: { state: true },
    _icons: { state: true },
  };

  value = "";
  label = "Icon";
  private _open = false;
  private _q = "";
  private _tab: "mdi" | "emoji" = "mdi";
  private _icons?: MdiIcon[];

  private _set(v: string): void {
    this.value = v;
    this._open = false;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: v }, bubbles: true, composed: true }));
  }

  private _toggle(): void {
    this._open = !this._open;
    if (this._open && !this._icons) loadIcons().then((l) => (this._icons = l));
    if (this._open) this.updateComplete.then(() => (this.renderRoot.querySelector("input") as HTMLInputElement | null)?.focus());
  }

  private _preview(v: string) {
    if (!v) return html`<span class="none">–</span>`;
    return v.startsWith("mdi:") ? html`<ha-icon .icon=${v}></ha-icon>` : html`<span class="emo">${v}</span>`;
  }

  protected render() {
    const q = this._q.trim().toLowerCase();
    let grid;
    if (this._tab === "emoji") {
      const list = EMOJI.filter(([e, w]) => !q || w.includes(q) || e === q);
      grid = list.map(([e, w]) => html`<button class="cell ${this.value === e ? "on" : ""}" title=${w} @click=${() => this._set(e)}><span class="emo">${e}</span></button>`);
    } else if (!this._icons) grid = html`<div class="msg">Loading icons…</div>`;
    else if (!this._icons.length) grid = html`<div class="msg">Couldn't load the icon list (offline?). Type a name like mdi:lightbulb below.</div>`;
    else {
      const words = q.replace(/^mdi:/, "").split(/\s+/).filter(Boolean);
      const hits = this._icons.filter((i) => words.every((w) => i.words.includes(w)));
      // Names that start with the search first.
      if (words.length) hits.sort((a, b) => Number(!a.name.startsWith(words[0])) - Number(!b.name.startsWith(words[0])));
      const shown = hits.slice(0, 240);
      grid = html`${shown.map(
        (i) => html`<button class="cell ${this.value === `mdi:${i.name}` ? "on" : ""}" title=${i.name} @click=${() => this._set(`mdi:${i.name}`)}><ha-icon .icon=${`mdi:${i.name}`}></ha-icon></button>`,
      )}${hits.length > shown.length ? html`<div class="msg">${hits.length - shown.length} more: type to narrow it down</div>` : nothing}${!hits.length ? html`<div class="msg">No icons match</div>` : nothing}`;
    }
    return html`<div class="field">
        <span class="lbl">${this.label}</span>
        <button class="current" @click=${() => this._toggle()}>${this._preview(this.value)}<span class="name">${this.value || "Choose an icon…"}</span><span class="caret">▾</span></button>
        ${this.value ? html`<button class="clear" title="No icon" @click=${() => this._set("")}>✕</button>` : nothing}
      </div>
      ${this._open
        ? html`<div class="pop">
            <div class="top">
              <button class="tab ${this._tab === "mdi" ? "on" : ""}" @click=${() => (this._tab = "mdi")}>Icons</button>
              <button class="tab ${this._tab === "emoji" ? "on" : ""}" @click=${() => (this._tab = "emoji")}>Emoji</button>
              <input type="search" placeholder=${this._tab === "mdi" ? "Search: lamp, fan, door…" : "Search emoji"} .value=${this._q}
                @input=${(e: Event) => (this._q = (e.target as HTMLInputElement).value)}
                @keydown=${(e: KeyboardEvent) => {
                  e.stopPropagation();
                  if (e.key === "Escape") this._open = false;
                  if (e.key === "Enter" && /^mdi:[\w-]+$/.test(this._q.trim())) this._set(this._q.trim());
                }} />
            </div>
            <div class="grid">${grid}</div>
          </div>`
        : nothing}`;
  }

  static styles = css`
    :host {
      display: block;
      position: relative;
    }
    .field {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .lbl {
      width: 100%;
      font-size: 12px;
      opacity: 0.8;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    .current {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 34px;
      padding: 2px 8px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      text-align: left;
    }
    .name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 13px;
    }
    .caret {
      opacity: 0.6;
    }
    .clear {
      border: none;
      background: none;
      opacity: 0.7;
    }
    ha-icon {
      --mdc-icon-size: 24px;
      width: 24px;
      height: 24px;
    }
    .emo {
      font-size: 20px;
      line-height: 1;
    }
    .none {
      width: 24px;
      text-align: center;
      opacity: 0.5;
    }
    .pop {
      position: absolute;
      z-index: 50;
      left: 0;
      right: 0;
      top: 100%;
      margin-top: 4px;
      min-width: 280px;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 10px;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
      padding: 8px;
    }
    .top {
      display: flex;
      gap: 4px;
      margin-bottom: 6px;
    }
    .tab {
      border: none;
      background: var(--secondary-background-color, #eee);
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 12px;
    }
    .tab.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    input {
      flex: 1;
      min-width: 0;
      font: inherit;
      font-size: 13px;
      padding: 4px 8px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: inherit;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(40px, 1fr));
      gap: 4px;
      max-height: 260px;
      overflow: auto;
    }
    .cell {
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid transparent;
      border-radius: 6px;
      background: none;
    }
    .cell:hover {
      background: var(--secondary-background-color, #eee);
    }
    .cell.on {
      border-color: var(--primary-color, #03a9f4);
    }
    .msg {
      grid-column: 1 / -1;
      font-size: 12px;
      opacity: 0.7;
      padding: 6px;
    }
  `;
}

if (!customElements.get("layer-card-icon-picker")) customElements.define("layer-card-icon-picker", LayerCardIconPicker);
