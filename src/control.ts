import { LitElement, css, html, svg, nothing } from "lit";
import type { ControlConfig, Hass, HassEntity } from "./types";

interface Target {
  /** The value now, in the control's own units. */
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  on: boolean;
  /** Sends a new value. */
  set: (v: number) => void;
  toggle: () => void;
}

const num = (v: unknown, d: number) => (Number.isFinite(Number(v)) ? Number(v) : d);

/** What a control changes for an entity, and how: picked from the entity's kind unless the config says otherwise. */
export function controlTarget(c: ControlConfig, st: HassEntity | undefined, call: (domain: string, service: string, data: Record<string, unknown>) => void): Target | undefined {
  if (!st) return undefined;
  const id = st.entity_id;
  const domain = id.split(".")[0];
  const a = st.attributes ?? {};
  const on = !["off", "closed", "idle", "paused", "standby", "unavailable", "unknown", "locked"].includes(st.state);
  const toggle = () => {
    if (domain === "media_player") call("media_player", "media_play_pause", { entity_id: id });
    else if (domain === "cover") call("cover", "toggle", { entity_id: id });
    else if (domain === "lock") call("lock", on ? "lock" : "unlock", { entity_id: id });
    else call("homeassistant", "toggle", { entity_id: id });
  };
  const base = { on, toggle };
  const attr = c.attribute;
  if (domain === "light" && (!attr || attr === "brightness"))
    return { ...base, value: on ? Math.round((num(a.brightness, 0) / 255) * 100) : 0, min: 0, max: 100, step: c.step ?? 1, unit: "%",
      set: (v) => (v <= 0 ? call("light", "turn_off", { entity_id: id }) : call("light", "turn_on", { entity_id: id, brightness_pct: Math.round(v) })) };
  if (domain === "fan" && (!attr || attr === "percentage"))
    return { ...base, value: on ? num(a.percentage, 0) : 0, min: 0, max: 100, step: c.step ?? num(a.percentage_step, 1), unit: "%",
      set: (v) => call("fan", "set_percentage", { entity_id: id, percentage: Math.round(v) }) };
  if (domain === "cover" && (!attr || attr === "current_position" || attr === "position"))
    return { ...base, value: num(a.current_position, on ? 100 : 0), min: 0, max: 100, step: c.step ?? 1, unit: "%",
      set: (v) => call("cover", "set_cover_position", { entity_id: id, position: Math.round(v) }) };
  if (domain === "media_player" && (!attr || attr === "volume_level"))
    return { ...base, value: Math.round(num(a.volume_level, 0) * 100), min: 0, max: 100, step: c.step ?? 1, unit: "%",
      set: (v) => call("media_player", "volume_set", { entity_id: id, volume_level: Math.round(v) / 100 }) };
  if ((domain === "climate" || domain === "water_heater") && (!attr || attr === "temperature")) {
    const u = (a.temperature_unit as string) ?? "°";
    return { ...base, value: num(a.temperature, num(a.min_temp, 16)), min: c.min ?? num(a.min_temp, 7), max: c.max ?? num(a.max_temp, 35),
      step: c.step ?? num(a.target_temp_step, 0.5), unit: u,
      set: (v) => call(domain, "set_temperature", { entity_id: id, temperature: v }) };
  }
  if (domain === "input_number" || domain === "number")
    return { ...base, value: num(st.state, 0), min: c.min ?? num(a.min, 0), max: c.max ?? num(a.max, 100), step: c.step ?? num(a.step, 1),
      unit: (a.unit_of_measurement as string) ?? "", set: (v) => call(domain, "set_value", { entity_id: id, value: v }) };
  // Anything else: on or off.
  return { ...base, value: on ? 1 : 0, min: 0, max: 1, step: 1, unit: "", set: (v) => (Boolean(v) !== on ? toggle() : undefined) };
}

/**
 * A control drawn by the card: a slider, a knob (an arc) or a toggle. Dragging shows the new value at once
 * and sends it to Home Assistant as you go (a few times a second) and when you let go.
 */
export class LayerCardControl extends LitElement {
  static properties = {
    config: { attribute: false },
    hass: { attribute: false },
    editing: { type: Boolean },
    _drag: { state: true },
  };

  config!: ControlConfig;
  hass?: Hass;
  /** While editing the card, the control doesn't change anything (so dragging moves the layer). */
  editing = false;
  private _drag?: number;
  /** The pointer that is dragging; only a held button moves the control. */
  private _pointer?: number;
  private _lastSend = 0;
  private _pending?: number;

  private _call = (domain: string, service: string, data: Record<string, unknown>) => {
    const h = this.hass as unknown as { callService?: (d: string, s: string, data: unknown) => Promise<unknown> } | undefined;
    h?.callService?.(domain, service, data);
  };

  private get _target() {
    return controlTarget(this.config, this.hass?.states?.[this.config?.entity], this._call);
  }

  /** The value at a pointer position (0 to 1 along the control). */
  private _fraction(e: PointerEvent): number {
    const r = this.getBoundingClientRect();
    const c = this.config;
    if (c.type === "knob") {
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const start = num(c.start_angle, 225);
      const sweep = num(c.sweep, 270);
      let a = (Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180) / Math.PI;
      a = (a - start + 720) % 360;
      // Past the end of the arc: snap to whichever end is nearer.
      if (a > sweep) a = a - sweep < (360 - sweep) / 2 ? sweep : 0;
      return a / sweep;
    }
    if (c.vertical) return 1 - (e.clientY - r.top) / r.height;
    return (e.clientX - r.left) / r.width;
  }

  private _valueAt(f: number, t: Target): number {
    const v = t.min + Math.max(0, Math.min(1, f)) * (t.max - t.min);
    const s = t.step || 1;
    return Math.round(Math.round(v / s) * s * 1000) / 1000;
  }

  private _send(v: number, now = false): void {
    const t = this._target;
    if (!t) return;
    const time = performance.now();
    if (now || time - this._lastSend > 250) {
      this._lastSend = time;
      this._pending = undefined;
      t.set(v);
    } else this._pending = v;
  }

  private _down = (e: PointerEvent): void => {
    if (this.editing || e.button !== 0) return;
    const t = this._target;
    if (!t) return;
    e.stopPropagation();
    if (this.config.type === "toggle") {
      t.toggle();
      return;
    }
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this._pointer = e.pointerId;
    this._drag = this._valueAt(this._fraction(e), t);
    this._send(this._drag);
  };

  private _move = (e: PointerEvent): void => {
    if (this._pointer !== e.pointerId || this._drag === undefined) return;
    // The button was let go somewhere the release wasn't seen: stop.
    if (e.pointerType === "mouse" && !(e.buttons & 1)) return this._up(e);
    const t = this._target;
    if (!t) return;
    const v = this._valueAt(this._fraction(e), t);
    if (v !== this._drag) {
      this._drag = v;
      this._send(v);
    }
  };

  private _wheelTimer?: number;

  /** The mouse wheel nudges sliders and knobs: up or right turns it up. */
  private _wheel = (e: WheelEvent): void => {
    if (this.editing || this._pointer !== undefined) return;
    const t = this._target;
    if (!t) return;
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? -e.deltaY : e.deltaX;
    if (!d) return;
    e.preventDefault();
    e.stopPropagation();
    const step = Math.max(t.step || 1, (t.max - t.min) / 50);
    const from = this._drag ?? t.value;
    const v = this._valueAt((from + Math.sign(d) * step - t.min) / (t.max - t.min || 1), t);
    if (v === from) return;
    this._drag = v;
    this._send(v);
    window.clearTimeout(this._wheelTimer);
    this._wheelTimer = window.setTimeout(() => {
      this._send(this._pending ?? v, true);
      const shown = this._drag;
      window.setTimeout(() => {
        if (this._drag === shown && this._pointer === undefined) this._drag = undefined;
      }, 1500);
    }, 300);
  };

  private _up = (e: PointerEvent): void => {
    if (this._pointer === undefined || this._pointer !== e.pointerId) return;
    this._pointer = undefined;
    if (this._drag === undefined) return;
    this._send(this._pending ?? this._drag, true);
    // Keep showing the dragged value until Home Assistant reports the new state.
    const shown = this._drag;
    window.setTimeout(() => {
      if (this._drag === shown) this._drag = undefined;
    }, 1500);
  };

  protected render() {
    const c = this.config;
    if (!c) return nothing;
    const t = this._target;
    if (!t) return html`<div class="msg">${c.entity ? `${c.entity} not found` : "Pick an entity"}</div>`;
    const value = this._drag ?? t.value;
    const f = t.max > t.min ? (value - t.min) / (t.max - t.min) : 0;
    const fill = c.color ?? "var(--primary-color, #03a9f4)";
    const track = c.track ?? "rgba(127,127,127,0.35)";
    const thumb = c.thumb ?? "#fff";
    const label = `${Math.round(value * 10) / 10}${t.unit}`;
    const handlers = { down: this._down, move: this._move, up: this._up };
    if (c.type === "toggle") {
      return html`<div class="hit toggle ${t.on ? "on" : ""}" @pointerdown=${handlers.down}
          style="--fill:${fill};--track:${track};--thumb:${thumb}" role="switch" aria-checked=${t.on ? "true" : "false"}>
        <div class="knobdot"></div>
      </div>`;
    }
    if (c.type === "knob") {
      const start = num(c.start_angle, 225);
      const sweep = num(c.sweep, 270);
      const w = Math.max(2, num(c.thickness, 10));
      const R = 50 - w / 2 - 1;
      const pt = (deg: number) => {
        const r = ((deg - 90) * Math.PI) / 180;
        return [50 + R * Math.cos(r), 50 + R * Math.sin(r)];
      };
      const arc = (from: number, to: number) => {
        const [x1, y1] = pt(from);
        const [x2, y2] = pt(to);
        const large = to - from > 180 ? 1 : 0;
        return `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2}`;
      };
      const end = start + sweep * Math.max(0, Math.min(1, f));
      const [hx, hy] = pt(end);
      return html`<svg class="hit" viewBox="0 0 100 100" @pointerdown=${handlers.down} @pointermove=${handlers.move} @pointerup=${handlers.up} @pointercancel=${handlers.up} @lostpointercapture=${handlers.up} @wheel=${this._wheel}>
        ${svg`<path d=${arc(start, start + sweep - 0.01)} fill="none" stroke=${track} stroke-width=${w} stroke-linecap="round" />
          ${f > 0.001 ? svg`<path d=${arc(start, end)} fill="none" stroke=${fill} stroke-width=${w} stroke-linecap="round" />` : nothing}
          <circle cx=${hx} cy=${hy} r=${w * 0.62} fill=${thumb} stroke="rgba(0,0,0,0.25)" stroke-width="0.6" />
          ${c.label !== false ? svg`<text x="50" y="50" text-anchor="middle" dominant-baseline="central" class="val">${label}</text>` : nothing}`}
      </svg>`;
    }
    const thick = Math.max(2, num(c.thickness, 8));
    const pct = `${Math.max(0, Math.min(1, f)) * 100}%`;
    return html`<div class="hit slider ${c.vertical ? "v" : "h"}" style="--fill:${fill};--track:${track};--thumb:${thumb};--t:${thick}px;--k:${thick > 14 ? 0.75 : 2.2};--f:${pct}"
        @pointerdown=${handlers.down} @pointermove=${handlers.move} @pointerup=${handlers.up} @pointercancel=${handlers.up} @lostpointercapture=${handlers.up} @wheel=${this._wheel}>
      <div class="track"><div class="bar"></div></div>
      <div class="thumb">${c.label ? html`<span class="tip">${label}</span>` : nothing}</div>
    </div>`;
  }

  static styles = css`
    :host {
      display: block;
      position: absolute;
      inset: 0;
      touch-action: none;
      user-select: none;
      color: inherit;
    }
    .hit {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
    }
    .msg {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      opacity: 0.7;
    }
    .val {
      font-size: 16px;
      font-weight: 600;
      fill: currentColor;
    }
    .slider .track {
      position: absolute;
      background: var(--track);
      border-radius: var(--t);
      overflow: hidden;
    }
    .slider .bar {
      position: absolute;
      background: var(--fill);
    }
    .slider.h .track {
      left: 0;
      right: 0;
      top: calc(50% - var(--t) / 2);
      height: var(--t);
    }
    .slider.h .bar {
      left: 0;
      top: 0;
      bottom: 0;
      width: var(--f);
    }
    .slider.v .track {
      top: 0;
      bottom: 0;
      left: calc(50% - var(--t) / 2);
      width: var(--t);
    }
    .slider.v .bar {
      left: 0;
      right: 0;
      bottom: 0;
      height: var(--f);
    }
    .thumb {
      position: absolute;
      /* Thin tracks get a bigger round handle; thick ones (pill sliders) a handle inside the track. */
      width: calc(var(--t) * var(--k, 2.2));
      height: calc(var(--t) * var(--k, 2.2));
      border-radius: 50%;
      background: var(--thumb);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
      translate: -50% -50%;
    }
    .slider.h .thumb {
      left: var(--f);
      top: 50%;
    }
    .slider.v .thumb {
      left: 50%;
      top: calc(100% - var(--f));
    }
    .tip {
      position: absolute;
      bottom: 120%;
      left: 50%;
      translate: -50% 0;
      font-size: 12px;
      white-space: nowrap;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    .toggle {
      border-radius: 999px;
      background: var(--track);
      transition: background 0.2s;
    }
    .toggle.on {
      background: var(--fill);
    }
    .knobdot {
      position: absolute;
      top: 8%;
      bottom: 8%;
      aspect-ratio: 1;
      left: 4%;
      border-radius: 50%;
      background: var(--thumb);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
      transition: left 0.2s, translate 0.2s;
    }
    .toggle.on .knobdot {
      left: 96%;
      translate: -100% 0;
    }
  `;
}

if (!customElements.get("layer-card-control")) customElements.define("layer-card-control", LayerCardControl);
