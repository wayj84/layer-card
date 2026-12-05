import { LitElement, css, html, type PropertyValues } from "lit";

/**
 * A picture behind a layer or the card. When the picture's address changes (such as a refresh of a
 * random wallpaper), the new picture is loaded first and then faded in over the old one.
 */
export class LayerBackground extends LitElement {
  static properties = {
    url: {},
    fit: {},
    position: {},
    under: {},
    _shown: { state: true },
    _next: { state: true },
    _fading: { state: true },
  };

  url = "";
  fit = "cover no-repeat";
  position = "center";
  under = "transparent";
  private _shown = "";
  private _next = "";
  private _fading = false;
  private _loading = "";

  protected willUpdate(changed: PropertyValues): void {
    if (!changed.has("url") || this.url === this._shown || this.url === this._loading) return;
    if (!this._shown) {
      this._shown = this.url;
      return;
    }
    const url = this.url;
    this._loading = url;
    const img = new Image();
    const go = () => {
      if (this._loading !== url) return;
      this._loading = "";
      this._next = url;
      this._fading = false;
      requestAnimationFrame(() => requestAnimationFrame(() => (this._fading = true)));
      window.setTimeout(() => {
        if (this._next !== url) return;
        this._shown = url;
        this._next = "";
        this._fading = false;
      }, 1100);
    };
    img.onload = go;
    img.onerror = go;
    img.src = url;
  }

  private _bg(url: string): string {
    return `background: url("${url.replace(/"/g, "%22")}") ${this.position} / ${this.fit}, ${this.under}`;
  }

  protected render() {
    return html`<div class="pic" style=${this._bg(this._shown)}></div>
      ${this._next ? html`<div class="pic next ${this._fading ? "in" : ""}" style=${this._bg(this._next)}></div>` : ""}`;
  }

  static styles = css`
    :host {
      display: block;
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      border-radius: inherit;
    }
    .pic {
      position: absolute;
      inset: 0;
    }
    .next {
      opacity: 0;
      transition: opacity 1s ease;
    }
    .next.in {
      opacity: 1;
    }
  `;
}

if (!customElements.get("layer-card-bg")) customElements.define("layer-card-bg", LayerBackground);
