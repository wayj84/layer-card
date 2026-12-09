import type { Hass, LayerCardConfig, LayerConfig } from "./types";

/**
 * Describe-it builder: Home Assistant's AI Task (ai_task.generate_data) writes a layout from a sentence,
 * using the home's real entities. The answer is checked and cleaned here before it reaches the card.
 */

export interface AiEntity {
  id: string;
  name: string;
  state: string;
  unit?: string;
  area?: string;
}

type Registry = {
  areas?: Record<string, { area_id: string; name: string }>;
  entities?: Record<string, { area_id?: string | null; device_id?: string | null; hidden?: boolean; entity_category?: string | null }>;
  devices?: Record<string, { area_id?: string | null }>;
};

/** Domains worth putting on a dashboard, best first. */
const DOMAINS = [
  "light", "switch", "fan", "cover", "climate", "media_player", "lock", "scene", "script", "sensor", "binary_sensor",
  "weather", "vacuum", "camera", "input_boolean", "input_number", "number", "select", "input_select", "person", "alarm_control_panel",
];

/** The entities the AI may use: those in a room when one is picked, otherwise the most useful ones. */
export function aiEntities(hass: Hass | undefined, areaId?: string, limit = 150): AiEntity[] {
  if (!hass) return [];
  const reg = hass as unknown as Registry;
  const areaOf = (id: string): string | undefined => {
    const e = reg.entities?.[id];
    return e?.area_id ?? (e?.device_id ? reg.devices?.[e.device_id]?.area_id ?? undefined : undefined) ?? undefined;
  };
  const out: (AiEntity & { rank: number })[] = [];
  for (const [id, st] of Object.entries(hass.states)) {
    const domain = id.split(".")[0];
    const rank = DOMAINS.indexOf(domain);
    if (rank < 0) continue;
    const e = reg.entities?.[id];
    if (e?.hidden || e?.entity_category) continue;
    const area = areaOf(id);
    if (areaId && area !== areaId) continue;
    const unit = st.attributes.unit_of_measurement as string | undefined;
    out.push({
      id,
      name: String(st.attributes.friendly_name ?? id),
      state: String(st.state).slice(0, 30),
      unit,
      area: area ? reg.areas?.[area]?.name ?? area : undefined,
      rank,
    });
  }
  out.sort((a, b) => a.rank - b.rank || a.id.localeCompare(b.id));
  return out.slice(0, limit).map(({ rank: _r, ...e }) => e);
}

/** The instructions sent to the AI: what Layer Card can draw, the canvas, the entities and the request. */
export function aiPrompt(description: string, ents: AiEntity[], size: { width: number; height: number }): string {
  const list = ents
    .map((e) => `${e.id} | ${e.name} | ${e.state}${e.unit ? ` ${e.unit}` : ""}${e.area ? ` | ${e.area}` : ""}`)
    .join("\n");
  return `You design a Home Assistant dashboard card for "Layer Card", a canvas of layers placed in percent.
Canvas: ${size.width} x ${size.height} px. Return ONLY one JSON object, no prose, no code fences:
{"name": string, "background": css colour or gradient, "layers": [layer, ...]}
Layers are listed bottom first. Every layer has "name", and "x", "y", "width", "height" as numbers in percent of the canvas
(0-100, x/y = top-left corner). Optional on any layer: "radius" (px), "opacity" (0-1), "background" (css colour),
"backdrop_blur" (px), "shadow" ("0 4px 12px rgba(0,0,0,.3)"), "color" (text colour), "tap_action" ({"action":"toggle"|"more-info","entity":id}).
Each layer is exactly ONE of:
- text: {"text": {"content": string, "size": px, "weight": 300-800, "color": css, "align": "left"|"center"|"right", "valign": "top"|"middle"|"bottom"}}
  Live values in content: {{ sensor.x | round(1) | unit }}, {{ light.x }} for the state, {{ climate.x.temperature }} for an attribute.
- shape: {"shape": {"type": "rectangle"|"ellipse"|"line", "fill": css, "radius": px, "gradient": {"angle": deg, "colors": [css, css]}}}
- control: {"control": {"type": "toggle"|"slider"|"knob"|"button"|"stepper"|"gauge", "entity": id, "text": label, "icon": "mdi:name", "color": css}}
  toggle/button: on/off things (light, switch, fan, input_boolean, scene, script). slider/knob: light brightness, cover position, fan speed,
  climate temperature, media volume, number. gauge: numeric sensors.
- card: {"card": {"type": "tile"|"thermostat"|"media-control"|"weather-forecast"|"entity"|"picture-entity", "entity": id}} for richer cards.
Rules: use ONLY entity ids from the list below, never invent one. Keep text readable against what is behind it.
Leave margins (about 4%), align things on a clear grid, group related items on panels (a rounded rectangle under them).
A good card has a heading, a few clear groups and no clutter. Pick a coherent palette.
Entities (id | name | state | room):
${list || "(none)"}

Request: ${description}`;
}

const LAYER_KEYS = new Set([
  "name", "x", "y", "width", "height", "rotation", "opacity", "background", "background_gradient", "color", "radius", "shadow",
  "backdrop_blur", "blend_mode", "text", "shape", "control", "card", "entity", "tap_action", "animation", "text_shadow",
]);
const KINDS = ["text", "shape", "control", "card"] as const;

/** Pulls the JSON object out of the AI's answer (it may add prose or code fences). */
export function extractJson(answer: unknown): unknown {
  if (answer && typeof answer === "object") return answer;
  const s = String(answer ?? "");
  const fenced = /```(?:json)?\s*([\s\S]*?)```/.exec(s);
  const body = fenced ? fenced[1] : s;
  const a = body.indexOf("{");
  const b = body.lastIndexOf("}");
  if (a < 0 || b <= a) throw new Error("The AI didn't answer with a design. Try again or describe it differently.");
  try {
    return JSON.parse(body.slice(a, b + 1));
  } catch {
    throw new Error("The AI's answer wasn't valid JSON. Try again.");
  }
}

const num = (v: unknown, lo: number, hi: number, d: number): number => {
  const n = typeof v === "number" ? v : parseFloat(String(v ?? ""));
  return Number.isFinite(n) ? Math.round(Math.min(hi, Math.max(lo, n)) * 10) / 10 : d;
};

/**
 * Turns the AI's answer into Layer Card config: only known settings, positions on the canvas, and only
 * entities that exist. Layers that refer to a missing entity are dropped, with a note.
 */
export function cleanAiDesign(answer: unknown, hass: Hass | undefined): { name: string; config: Pick<LayerCardConfig, "background" | "layers">; notes: string[] } {
  const raw = extractJson(answer) as { name?: unknown; background?: unknown; layers?: unknown };
  const notes: string[] = [];
  const known = (id: unknown) => typeof id === "string" && (!hass || !!hass.states[id]);
  const layers: LayerConfig[] = [];
  const src = Array.isArray(raw.layers) ? raw.layers : [];
  for (const item of src) {
    if (!item || typeof item !== "object") continue;
    const l = item as Record<string, unknown>;
    const kind = KINDS.find((k) => l[k] && typeof l[k] === "object");
    if (!kind) continue;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(l)) if (LAYER_KEYS.has(k)) out[k] = v;
    // One kind per layer.
    for (const k of KINDS) if (k !== kind) delete out[k];
    const x = num(l.x, -20, 100, 0);
    const y = num(l.y, -20, 100, 0);
    out.x = x;
    out.y = y;
    out.width = num(l.width, 0.5, 140, 20);
    out.height = num(l.height, 0.5, 140, 10);
    if (out.opacity !== undefined) out.opacity = num(out.opacity, 0, 1, 1);
    if (out.rotation !== undefined) out.rotation = num(out.rotation, -360, 360, 0);
    if (typeof out.name !== "string") out.name = kind === "text" ? "Text" : kind === "shape" ? "Panel" : kind === "control" ? "Control" : "Card";
    const ent = kind === "control" ? (out.control as { entity?: unknown }).entity : kind === "card" ? (out.card as { entity?: unknown }).entity : undefined;
    if (kind === "control" || kind === "card") {
      if (kind === "card" && typeof (out.card as { type?: unknown }).type !== "string") continue;
      if (kind === "control" && typeof (out.control as { type?: unknown }).type !== "string") continue;
      if (ent !== undefined && !known(ent)) {
        notes.push(`Left out "${out.name}": ${String(ent)} isn't in this home.`);
        continue;
      }
      if (kind === "control" && ent === undefined) continue;
    }
    if (kind === "text") {
      const t = out.text as { content?: unknown };
      if (typeof t.content !== "string") continue;
      // Values from entities that don't exist would show as errors: drop those blocks.
      t.content = t.content.replace(/\{\{\s*([a-z_]+\.\w+)[^}]*\}\}/g, (m, id: string) => {
        if (known(id) || known(id.split(".").slice(0, 2).join("."))) return m;
        notes.push(`Removed a value from ${id} in "${out.name}" (not in this home).`);
        return "";
      });
    }
    if (out.entity !== undefined && !known(out.entity)) delete out.entity;
    const tap = out.tap_action as { entity?: unknown } | undefined;
    if (tap && (typeof tap !== "object" || (tap.entity !== undefined && !known(tap.entity)))) delete out.tap_action;
    layers.push(out as LayerConfig);
  }
  if (!layers.length) throw new Error("The AI's design had no layers Layer Card can use. Try describing it in more detail.");
  const bg = typeof raw.background === "string" && raw.background.length < 300 ? raw.background : undefined;
  return { name: typeof raw.name === "string" ? raw.name.slice(0, 60) : "AI design", config: { ...(bg ? { background: bg } : {}), layers }, notes };
}

type Conn = { connection?: { sendMessagePromise?: (m: Record<string, unknown>) => Promise<unknown> } };

/** AI Task entities set up in Home Assistant. */
export function aiTaskEntities(hass: Hass | undefined): string[] {
  return Object.keys(hass?.states ?? {}).filter((id) => id.startsWith("ai_task."));
}

/** Asks Home Assistant's AI Task for the design. */
export async function runAiTask(hass: Hass | undefined, instructions: string, entityId?: string): Promise<unknown> {
  const conn = (hass as unknown as Conn | undefined)?.connection;
  if (!conn?.sendMessagePromise) throw new Error("Not connected to Home Assistant.");
  const r = (await conn.sendMessagePromise({
    type: "call_service",
    domain: "ai_task",
    service: "generate_data",
    service_data: { task_name: "Layer Card design", instructions, ...(entityId ? { entity_id: entityId } : {}) },
    return_response: true,
  })) as { response?: { data?: unknown } };
  const data = r?.response?.data;
  if (data === undefined) throw new Error("The AI Task gave no answer.");
  return data;
}
