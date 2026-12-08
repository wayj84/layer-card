import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import type { Hass } from "./types";
import type { VideoConfig } from "./types";

/** The YouTube video id in a link (watch, youtu.be, shorts, embed or live), or the link itself when it is an id. */
/**
 * The address of a WebRTC / go2rtc stream page. Adds http:// to a bare "host:port/…" address (otherwise the
 * browser reads it as a path on Home Assistant and shows Home Assistant inside the layer), and refuses
 * addresses that would load Home Assistant's own pages.
 */
export function streamPage(u: string): string | undefined {
  let s = u.trim();
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s) && !s.startsWith("/") && /^[\w.-]+(:\d+)?(\/|$)/.test(s)) s = `http://${s}`;
  let url: URL;
  try {
    url = new URL(s, typeof location === "undefined" ? "http://homeassistant.local:8123/" : location.href);
  } catch {
    return undefined;
  }
  if (url.origin === (typeof location === "undefined" ? "http://homeassistant.local:8123" : location.origin) && !/^\/(local|api|hacsfiles|media)\//.test(url.pathname)) return undefined;
  return url.href;
}

/** A go2rtc stream name (front, driveway_sub) or rtsp link, played with the WebRTC Camera card, not a page address. */
export function isStreamName(u: string): boolean {
  const s = u.trim();
  return /^[\w-]+$/.test(s) || /^rtsps?:\/\//i.test(s);
}

export function youtubeId(link: string): string | undefined {
  const s = link.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = /(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/.exec(s);
  return m?.[1];
}

/** Which kind of source an address is, when the config doesn't say. */
export function videoKind(v: VideoConfig): NonNullable<VideoConfig["source"]> {
  if (v.source) return v.source;
  const u = v.url ?? "";
  if (youtubeId(u) && /youtu/.test(u)) return "youtube";
  if (v.entity?.startsWith("camera.")) return "camera";
  return "url";
}

let chromaId = 0;

/**
 * A video: a file or link, a file in Home Assistant's media, YouTube, a camera's live stream through
 * Home Assistant, or a WebRTC / go2rtc page. Muted autoplay (browsers only autoplay muted video), loops,
 * trims, speed, tap to play or pause, green screen, and it pauses while off screen or when told to.
 */
/**
 * Where each video was, by address. When the card redraws a video (Home Assistant rebuilds cards while you
 * edit, and some changes rebuild a layer), the new one carries on from the same spot instead of restarting.
 */
const positions = new Map<string, { t: number; at: number; dur: number; loop: boolean }>();

/** Where each YouTube video was (by video id), reported by the player itself. */
const ytPositions = new Map<string, { t: number; at: number }>();

export class LayerCardVideo extends LitElement {
  static properties = {
    config: { attribute: false },
    hass: { attribute: false },
    url: {},
    playing: { type: Boolean },
    still: { type: Boolean },
    _src: { state: true },
    _paused: { state: true },
    _error: { state: true },
  };

  config: VideoConfig = {};
  hass?: Hass;
  /** The resolved address ({{ }} values already filled in). */
  url = "";
  /** False pauses it (conditions, off screen). */
  playing = true;
  /** Shows a still picture instead of a live camera (while editing). */
  still = false;
  private _src = "";
  private _paused = false;
  private _error = "";
  private _resolved = "";
  private _chroma = `lc-chroma-${++chromaId}`;
  private _io?: IntersectionObserver;
  private _visible = true;
  private _ro?: ResizeObserver;
  private _box = { w: 0, h: 0 };
  private _fitTimer?: number;

  /**
   * Whether cameras and streams run. They stop a few seconds after the layer is hidden (a visibility condition,
   * off screen or the browser tab in the background) and start again when it shows, unless keep_streaming is set.
   */
  private _live = false;
  private _liveTimer?: number;
  private _startTimer?: number;

  private _setLive(): void {
    const want = !!this.config?.keep_streaming || (this._visible && document.visibilityState !== "hidden");
    if (want) {
      window.clearTimeout(this._liveTimer);
      this._liveTimer = undefined;
      // Start once the layer has shown for a moment, so layers hidden right after the first draw never connect.
      if (!this._live && this._startTimer === undefined)
        this._startTimer = window.setTimeout(() => {
          this._startTimer = undefined;
          this._live = true;
          this.requestUpdate();
        }, 250);
    } else if (this._startTimer !== undefined) {
      window.clearTimeout(this._startTimer);
      this._startTimer = undefined;
    } else if (this._live && this._liveTimer === undefined) {
      this._liveTimer = window.setTimeout(() => {
        this._liveTimer = undefined;
        this._live = false;
        this.requestUpdate();
      }, 5000);
    }
  }

  private _onTab = (): void => {
    this._setLive();
    this._sync();
  };

  connectedCallback(): void {
    super.connectedCallback();
    this._io = new IntersectionObserver(([e]) => {
      this._visible = e.isIntersecting;
      this._setLive();
      this._sync();
    });
    document.addEventListener("visibilitychange", this._onTab);
    if (this.config?.keep_streaming) this._setLive();
    this._io.observe(this);
    window.addEventListener("message", this._onMessage);
    this._ro = new ResizeObserver(([e]) => {
      const w = Math.round(e.contentRect.width);
      const h = Math.round(e.contentRect.height);
      if (w !== this._box.w || h !== this._box.h) {
        this._box = { w, h };
        const k = videoKind(this.config);
        if (k === "youtube" || k === "webrtc") this.requestUpdate();
      }
    });
    this._ro.observe(this);
    // Home Assistant's camera players draw their video inside their own shadow roots, created later.
    this._fitTimer = window.setInterval(() => this._fitCamera(), 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._remember();
    this._io?.disconnect();
    this._ro?.disconnect();
    window.removeEventListener("message", this._onMessage);
    window.clearInterval(this._fitTimer);
    window.clearInterval(this._ytHello);
    window.clearTimeout(this._ytWatch);
    if (this._ytBlocked) this._setBlocked(false);
    document.removeEventListener("visibilitychange", this._onTab);
    window.clearTimeout(this._liveTimer);
    window.clearTimeout(this._startTimer);
    this._liveTimer = this._startTimer = undefined;
  }

  private get _fit(): string {
    const f = this.config?.fit;
    return f === "contain" ? "contain" : f === "stretch" ? "fill" : "cover";
  }

  /** Fits the video inside Home Assistant's camera player, which ignores the layer's fit by itself. */
  private _fitCamera(): void {
    const kind = videoKind(this.config);
    if (kind !== "camera" && kind !== "webrtc") return;
    const fit = this._fit;
    const pos = this.config.position ?? "center";
    const walk = (root: ParentNode) => {
      for (const el of Array.from(root.querySelectorAll("*")) as HTMLElement[]) {
        const tag = el.tagName;
        if (tag === "VIDEO" || tag === "IMG") {
          const st = el.style;
          if (st.objectFit !== fit || st.objectPosition !== pos) {
            st.setProperty("width", "100%", "important");
            st.setProperty("height", "100%", "important");
            st.setProperty("max-height", "none", "important");
            st.objectFit = fit;
            st.objectPosition = pos;
          }
          if (tag === "VIDEO" && (el as HTMLVideoElement).controls && !this.config.controls) (el as HTMLVideoElement).controls = false;
        } else if (tag.includes("-")) {
          el.style.display = "block";
          el.style.width = "100%";
          el.style.height = "100%";
        }
        if (el.shadowRoot) walk(el.shadowRoot);
      }
    };
    const cam = this.renderRoot?.querySelector("ha-camera-stream, webrtc-camera") as HTMLElement | null;
    if (cam?.shadowRoot) walk(cam.shadowRoot);
    if (cam && cam.tagName === "WEBRTC-CAMERA") walk(cam);
  }

  /** The WebRTC Camera card for a stream name, made once and kept while its settings stay the same. */
  private _rtc?: { key: string; el: HTMLElement & { setConfig?: (c: unknown) => void; hass?: unknown } };

  private _rtcCard(name: string): HTMLElement {
    const c = this.config;
    const cfg = { url: name, mode: c.mode || "webrtc,mse,hls,mjpeg", media: c.sound ? "video,audio" : "video", muted: !c.sound, ui: !!c.controls, background: true, intersection: 0 };
    const key = JSON.stringify(cfg);
    if (this._rtc?.key !== key) {
      const el = document.createElement("webrtc-camera") as HTMLElement & { setConfig?: (c: unknown) => void; hass?: unknown };
      try {
        el.setConfig?.(cfg);
      } catch (e) {
        console.warn("layer-card: WebRTC Camera card refused", cfg, e);
      }
      el.style.cssText = "display:block;width:100%;height:100%";
      this._rtc = { key, el };
    }
    if (this.hass && this._rtc.el.hass !== this.hass) this._rtc.el.hass = this.hass;
    window.setTimeout(() => this._fitCamera(), 300);
    return this._rtc.el;
  }

  /**
   * Players in a frame (YouTube, WebRTC pages) always fit their video inside. Cover makes the frame
   * bigger than the layer (cut off at the edges); stretch scales it to fill. Assumes 16:9 video.
   */
  private _frameStyle(): string {
    const { w, h } = this._box;
    const fit = this._fit;
    if (!w || !h || fit === "contain") return "";
    const r = 16 / 9;
    if (fit === "cover") {
      const fw = Math.max(w, h * r);
      const fh = Math.max(h, w / r);
      return `width:${fw}px;height:${fh}px;left:${(w - fw) / 2}px;top:${(h - fh) / 2}px;`;
    }
    const cw = Math.min(w, h * r);
    const ch = cw / r;
    return `width:${cw}px;height:${ch}px;left:${(w - cw) / 2}px;top:${(h - ch) / 2}px;transform:scale(${w / cw},${h / ch});`;
  }

  private get _video(): HTMLVideoElement | null {
    return this.renderRoot?.querySelector("video") ?? null;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("url") || changed.has("config")) {
      const u = this.url || this.config.url || "";
      // Files in Home Assistant's media need a signed address, asked for when the video loads.
      if (u.startsWith("media-source://")) {
        if (u !== this._resolved) {
          this._resolved = u;
          this._resolve(u);
        }
      } else this._src = u;
    }
  }

  private async _resolve(id: string): Promise<void> {
    const h = this.hass as unknown as { callWS?: (m: unknown) => Promise<{ url: string }> } | undefined;
    if (!h?.callWS) {
      this._error = "Home Assistant media needs Home Assistant";
      return;
    }
    try {
      const r = await h.callWS({ type: "media_source/resolve_media", media_content_id: id, expires: 60 * 60 * 24 });
      this._src = r.url;
      this._error = "";
    } catch (e) {
      this._error = `Can't open ${id.replace("media-source://media_source/", "")}: ${(e as Error).message ?? e}`;
    }
  }

  protected updated(): void {
    this._setLive();
    this._fitCamera();
    const v = this._video;
    if (!v) return this._sync();
    const c = this.config;
    v.playbackRate = Number(c.speed) > 0 ? Number(c.speed) : 1;
    v.muted = c.sound !== true;
    this._sync();
  }

  /** Plays or pauses to match the conditions, the screen and the tap toggle. */
  private _yt?: { base: string; id: string; src: string };

  private get _frame(): HTMLIFrameElement | null {
    return this.renderRoot?.querySelector("iframe") ?? null;
  }

  /** Player state from YouTube's messages: -1 unstarted, 0 ended, 1 playing, 2 paused, 3 buffering, 5 cued. */
  private _ytState?: number;
  private _ytReady = false;
  /** Autoplay was refused (iPad low power mode, sound on, the app's web view): the player takes taps until it plays. */
  private _ytBlocked = false;
  private _ytError?: number;
  private _ytTries = 0;
  private _ytHello?: number;
  private _ytWatch?: number;

  /** Says hello to the YouTube player until it answers (it can load slowly on tablets), then plays or pauses it. */
  private _ytListen = (): void => {
    window.clearInterval(this._ytHello);
    this._ytReady = false;
    let n = 0;
    const hello = () => {
      if (this._ytReady || ++n > 60) return window.clearInterval(this._ytHello);
      this._frame?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: this._chroma }), "*");
    };
    hello();
    this._ytHello = window.setInterval(hello, 250);
  };

  private _ytCommand(func: string, args: unknown[] = []): void {
    this._frame?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  }

  private _ytLastT?: number;
  private _ytT?: number;

  /** While the video should play, checks every few seconds that its time moves on. If it doesn't, retries muted
   *  (Safari won't start a video with sound by itself), then asks for a tap and lifts the video above the layers
   *  covering it so the tap reaches the player. */
  private _ytCheck(): void {
    window.clearTimeout(this._ytWatch);
    if (!this._yt || !(this.playing && this._visible) || this._ytError) return;
    this._ytWatch = window.setTimeout(() => {
      if (!this._yt || !(this.playing && this._visible) || this._ytError) return;
      const moving = this._ytState === 1 && this._ytT !== undefined && this._ytT !== this._ytLastT;
      this._ytLastT = this._ytT;
      if (moving) {
        this._ytTries = 0;
        this._setBlocked(false);
      } else {
        this._ytTries++;
        if (this._ytTries === 1) {
          this._ytCommand("mute");
          this._ytCommand("playVideo");
        } else if (this._ytTries >= 3) this._setBlocked(true);
      }
      this._ytCheck();
    }, 4000);
  }

  private _setBlocked(b: boolean): void {
    if (this._ytBlocked === b) return;
    this._ytBlocked = b;
    this.requestUpdate();
    this.dispatchEvent(new CustomEvent("lc-video-blocked", { detail: { blocked: b }, bubbles: true, composed: true }));
  }

  private _onMessage = (e: MessageEvent): void => {
    const f = this._frame;
    if (!f || !this._yt || e.source !== f.contentWindow) return;
    let d: { event?: string; info?: unknown } | undefined;
    try {
      d = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
    } catch {
      return;
    }
    if (!d) return;
    if (!this._ytReady) {
      this._ytReady = true;
      window.clearInterval(this._ytHello);
      this._ytPlaying = undefined;
      this._sync();
    }
    const info = d.info as { currentTime?: number; playerState?: number } | number | undefined;
    if (d.event === "onError") {
      this._ytError = Number(info);
      this.requestUpdate();
      return;
    }
    const st = typeof info === "number" && d.event === "onStateChange" ? info : typeof info === "object" ? info?.playerState : undefined;
    if (typeof st === "number" && st !== this._ytState) {
      this._ytState = st;
    }
    const t = typeof info === "object" ? info?.currentTime : undefined;
    if (typeof t === "number") {
      if (this._ytBlocked && this._ytT !== undefined && t !== this._ytT && this._ytState === 1) {
        this._ytTries = 0;
        this._setBlocked(false);
      }
      this._ytT = t;
      ytPositions.set(this._yt.id, { t, at: performance.now() });
    }
  };

  private _ytPlaying?: boolean;

  private _sync(): void {
    if (this._yt && this._frame) {
      const want = this.playing && this._visible;
      if (want !== this._ytPlaying) {
        this._ytPlaying = want;
        this._ytCommand(want ? "playVideo" : "pauseVideo");
        this._ytTries = 0;
        if (want) this._ytCheck();
        else {
          window.clearTimeout(this._ytWatch);
          this._setBlocked(false);
        }
      }
    }
    const v = this._video;
    if (!v) return;
    const want = this.playing && this._visible && !this._paused;
    if (want && v.paused) v.play().catch(() => undefined);
    else if (!want && !v.paused) v.pause();
  }

  /** Notes where the video is, keyed by its address without the changing signature. */
  private _remember(): void {
    const v = this._video;
    if (!v || !this._src || !(v.currentTime > 0)) return;
    positions.set(this._key, { t: v.currentTime, at: performance.now(), dur: v.duration || 0, loop: v.loop || this.config?.loop !== false });
  }

  private get _key(): string {
    return (this._resolved || this._src).replace(/[?&]authSig=[^&]*/, "");
  }

  /** Picks up where an earlier copy of this video was (within the last half minute). */
  private _resume(v: HTMLVideoElement): boolean {
    const p = positions.get(this._key);
    if (!p || performance.now() - p.at > 30000) return false;
    let t = p.t + (this.playing ? (performance.now() - p.at) / 1000 : 0);
    const dur = v.duration || p.dur;
    if (dur > 0) t = p.loop ? t % dur : Math.min(t, dur);
    v.currentTime = t;
    return true;
  }

  private _time = (): void => {
    const v = this._video;
    if (!v) return;
    this._remember();
    const start = Number(this.config.start) || 0;
    const end = Number(this.config.end) || 0;
    if (end > start && v.currentTime >= end) {
      if (this.config.loop === false) v.pause();
      else v.currentTime = start;
    }
  };

  private _tap = (e: Event): void => {
    if (this.config.tap !== "toggle") return;
    e.stopPropagation();
    this._paused = !this._paused;
  };

  private _chromaFilter() {
    const k = this.config.chroma;
    if (!k?.color || k.color === "none") return nothing;
    // Alpha falls as the key colour's channel rises above the other two.
    const s = Math.max(1, Number(k.strength ?? 4));
    const row =
      k.color === "blue" ? `${-s / 2} ${-s / 2} ${s} 0` : k.color === "red" ? `${s} ${-s / 2} ${-s / 2} 0` : `${-s / 2} ${s} ${-s / 2} 0`;
    // The alpha row turns "how much of the key colour" into see-through; 1 + … keeps everything else solid.
    const alpha = row.split(" ").map((n) => String(-Number(n))).join(" ");
    return html`<svg class="defs" width="0" height="0" aria-hidden="true"><filter id=${this._chroma} color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  ${alpha} 1" />
    </filter></svg>`;
  }

  protected render() {
    const c = this.config;
    const fit = c.fit === "contain" ? "contain" : c.fit === "stretch" ? "fill" : "cover";
    const kind = videoKind(c);
    const filter = c.chroma?.color && c.chroma.color !== "none" ? `filter:url(#${this._chroma});` : "";
    if (this._error) return html`<div class="msg">${this._error}</div>`;
    if (kind === "youtube") {
      const id = youtubeId(this.url || c.url || "");
      if (!id) return html`<div class="msg">Paste a YouTube link</div>`;
      // The address only changes with the video or its settings, so redraws never reload the player.
      // Play and pause go through YouTube's player messages instead of the address.
      const base = `${id}|${c.sound}|${c.controls}|${c.loop}|${c.start}|${c.end}`;
      if (this._yt?.base !== base) {
        const p = ytPositions.get(id);
        const resumeAt = p && performance.now() - p.at < 30000 ? Math.floor(p.t + (performance.now() - p.at) / 1000) : 0;
        const from = Math.max(resumeAt, Math.floor(Number(c.start) || 0));
        const q = new URLSearchParams({
          autoplay: "1",
          mute: c.sound ? "0" : "1",
          controls: c.controls ? "1" : "0",
          playsinline: "1",
          rel: "0",
          modestbranding: "1",
          enablejsapi: "1",
          origin: location.origin,
          ...(c.loop !== false ? { loop: "1", playlist: id } : {}),
          ...(from > 0 ? { start: String(from) } : {}),
          ...(Number(c.end) > 0 ? { end: String(Math.floor(Number(c.end))) } : {}),
        });
        this._yt = { base, id, src: `https://www.youtube-nocookie.com/embed/${id}?${q}` };
        this._ytState = undefined;
        this._ytT = this._ytLastT = undefined;
        if (this._ytBlocked) queueMicrotask(() => this._setBlocked(false));
        this._ytError = undefined;
        this._ytTries = 0;
      }
      const err = this._ytError
        ? this._ytError === 101 || this._ytError === 150
          ? "The video's owner doesn't allow it to play on other sites."
          : this._ytError === 153
            ? "YouTube refused to play it here (error 153)."
            : `YouTube couldn't play this video (error ${this._ytError}).`
        : "";
      return html`<iframe class="frame" src=${this._yt.src} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" @load=${this._ytListen}
        allowfullscreen playsinline referrerpolicy="strict-origin-when-cross-origin"
        style="${this._frameStyle()}pointer-events:${c.controls || this._ytBlocked ? "auto" : "none"}"></iframe>
        ${err ? html`<div class="msg yt-note">${err}</div>` : this._ytBlocked ? html`<div class="yt-tap">▶ Tap the video to start it</div>` : nothing}`;
    }
    if (kind === "webrtc") {
      const u = this.url || c.url || "";
      if (!u) return html`<div class="msg">Type a go2rtc stream name (such as driveway) or paste a stream page address</div>`;
      if (!this._live) return html``;
      if (isStreamName(u)) {
        if (!customElements.get("webrtc-camera"))
          return html`<div class="msg">Stream names play through the WebRTC Camera card. Install it from HACS (AlexxIT/WebRTC), or paste a go2rtc stream page address.</div>`;
        return html`${this._chromaFilter()}<div class="media rtc" style="${filter}">${this._rtcCard(u.trim())}</div>`;
      }
      const page = streamPage(u);
      if (!page)
        return html`<div class="msg">That address opens Home Assistant itself. Use the go2rtc stream page, such as
          http://192.168.1.10:1984/stream.html?src=front&amp;mode=webrtc</div>`;
      return html`<iframe class="frame" src=${page} allow="autoplay; fullscreen" style="${this._frameStyle()}pointer-events:${c.controls ? "auto" : "none"}"></iframe>`;
    }
    if (kind === "camera") {
      const st = c.entity ? this.hass?.states?.[c.entity] : undefined;
      if (!st) return html`<div class="msg">Pick a camera</div>`;
      if (!this._live) return html``;
      if (this.still || !this.playing || !customElements.get("ha-camera-stream")) {
        const pic = st.attributes?.entity_picture as string | undefined;
        return html`${this._chromaFilter()}<img class="media" src=${pic ?? ""} alt="" style="object-fit:${fit};${filter}" />`;
      }
      return html`${this._chromaFilter()}<ha-camera-stream class="media cam" .hass=${this.hass} .stateObj=${st} .muted=${!c.sound} .controls=${!!c.controls}
        style="${filter}" @playing=${() => this._fitCamera()}></ha-camera-stream>`;
    }
    if (/^rtsps?:\/\//i.test(this._src)) return html`<div class="msg">Browsers can't play rtsp:// links. Add the camera to Home Assistant (or go2rtc) and pick it as a camera.</div>`;
    if (!this._src) return html`<div class="msg">🎬</div>`;
    return html`${this._chromaFilter()}<video class="media" src=${this._src} poster=${c.poster ?? ""} playsinline muted
      ?loop=${c.loop !== false && !(Number(c.end) > 0)} ?controls=${!!c.controls} preload="auto"
      style="object-fit:${fit};object-position:${c.position ?? "center"};${filter}"
      @loadedmetadata=${(e: Event) => {
        const v = e.target as HTMLVideoElement;
        if (!this._resume(v) && Number(c.start) > 0) v.currentTime = Number(c.start);
        this._sync();
      }}
      @timeupdate=${this._time} @ended=${() => this.config.loop !== false && this._video && ((this._video.currentTime = Number(c.start) || 0), this._sync())}
      @error=${() => this._src.includes("authSig") && this._resolved && this._resolve(this._resolved)}
      @click=${this._tap}></video>`;
  }

  static styles = css`
    :host {
      display: block;
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    .media,
    .frame {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }
    .cam {
      --video-max-height: 100%;
    }
    .yt-tap {
      position: absolute;
      left: 50%;
      bottom: 12%;
      translate: -50% 0;
      padding: 6px 14px;
      border-radius: 16px;
      background: rgba(0, 0, 0, 0.65);
      color: #fff;
      font: 500 14px var(--ha-font-family-body, sans-serif);
      pointer-events: none;
      white-space: nowrap;
    }
    .msg.yt-note {
      position: absolute;
      inset: auto 0 0 0;
      pointer-events: none;
    }
    .msg {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 8px;
      font-size: 13px;
      color: #fff;
      background: rgba(0, 0, 0, 0.45);
    }
    .defs {
      position: absolute;
      width: 0;
      height: 0;
    }
  `;
}

if (!customElements.get("layer-card-video")) customElements.define("layer-card-video", LayerCardVideo);
