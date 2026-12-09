import type { Hass, LayerCardConfig, LayerConfig } from "./types";

/**
 * Design files: a whole card (or a starter design) in one JSON file, with its pictures packed inside and
 * the entities it uses listed as "slots", so it can be opened on another Home Assistant and pointed at
 * that home's entities.
 */
export interface DesignSlot {
  /** The entity id used in the design's config. */
  id: string;
  domain: string;
  /** What it is for, e.g. "Room light". */
  label?: string;
  device_class?: string;
  optional?: boolean;
}

export interface DesignAsset {
  name?: string;
  /** MIME type, e.g. image/jpeg or video/mp4. */
  type?: string;
  /** The file itself, as a data: URL. */
  data?: string;
  /** Or a link to it (starter designs). */
  url?: string;
  /** Asks the person for their own picture, e.g. "Photo of the room". */
  prompt?: string;
}

export interface DesignFile {
  layer_card_design: 1;
  id?: string;
  name: string;
  description?: string;
  author?: string;
  config: Omit<LayerCardConfig, "type"> & { type?: string };
  slots: DesignSlot[];
  assets: Record<string, DesignAsset>;
}

export const ASSET_PREFIX = "lc-asset:";
const ASSET_RE = /^lc-asset:([\w-]+)$/;
/** Files Home Assistant serves itself, which a design file packs in. */
const LOCAL_FILE = /^(\/(api\/image\/serve|local|media\/local)\/|media-source:\/\/media_source\/)/;
const MAX_ASSET = 30 * 1024 * 1024;

export const DOMAINS = [
  "light", "switch", "sensor", "binary_sensor", "media_player", "cover", "climate", "camera", "fan", "weather",
  "input_boolean", "input_number", "input_select", "input_text", "input_datetime", "number", "select", "lock",
  "person", "sun", "scene", "script", "automation", "vacuum", "alarm_control_panel", "water_heater", "button",
  "device_tracker", "zone", "calendar", "update", "image", "remote", "humidifier", "event", "todo", "valve",
  "lawn_mower", "siren", "timer", "counter",
];
const ENTITY_RE = new RegExp(`(?<![\\w./:-])((?:${DOMAINS.join("|")})\\.[a-z0-9_]+)(?![\\w(])`, "g");

/** Copies a value, passing every string through fn. */
export function mapStrings<T>(v: T, fn: (s: string) => string): T {
  if (typeof v === "string") return fn(v) as unknown as T;
  if (Array.isArray(v)) return v.map((x) => mapStrings(x, fn)) as unknown as T;
  if (v && typeof v === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) out[k] = mapStrings(x, fn);
    return out as T;
  }
  return v;
}

/** Entity ids written anywhere in a config (keys, templates, conditions), in first-seen order. */
export function entitiesIn(config: unknown): string[] {
  const seen = new Set<string>();
  mapStrings(config, (s) => {
    for (const m of s.matchAll(ENTITY_RE)) seen.add(m[1]);
    return s;
  });
  return [...seen];
}

/** Puts other entities in place of the design's own, everywhere they are written. */
export function replaceEntities<T>(config: T, map: Record<string, string>): T {
  const pairs = Object.entries(map).filter(([a, b]) => b && a !== b);
  if (!pairs.length) return config;
  const re = new RegExp(`(?<![\\w./:-])(${pairs.map(([a]) => a.replace(/\./g, "\\.")).join("|")})(?![\\w(])`, "g");
  const to = Object.fromEntries(pairs);
  return mapStrings(config, (s) => s.replace(re, (m) => to[m] ?? m));
}

/** Puts uploaded or linked files in place of lc-asset: references. Missing ones become "". */
export function replaceAssets<T>(config: T, urls: Record<string, string>): T {
  return mapStrings(config, (s) => {
    const m = ASSET_RE.exec(s);
    return m ? urls[m[1]] ?? "" : s;
  });
}

/** Makes layer ids unique against the ones already on the card, so a design can be added on top. */
export function renameIds(layers: LayerConfig[], taken: Set<string>): LayerConfig[] {
  const map: Record<string, string> = {};
  for (const l of layers) {
    if (!l.id || !taken.has(l.id)) continue;
    let n = 2;
    while (taken.has(`${l.id}-${n}`)) n++;
    map[l.id] = `${l.id}-${n}`;
    taken.add(map[l.id]);
  }
  return layers.map((l) => ({ ...l, ...(l.id && map[l.id] ? { id: map[l.id] } : {}), ...(l.parent && map[l.parent] ? { parent: map[l.parent] } : {}) }));
}

const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !DOMAINS.includes(w));

/**
 * Picks an entity of this home for each slot: the same id if it exists, otherwise the same kind
 * (domain and device class) whose name shares most words with the slot, preferring ones not used yet.
 */
export function suggestEntities(slots: DesignSlot[], hass?: Hass, area?: string, swap = false): Record<string, string> {
  const out: Record<string, string> = {};
  const states = hass?.states ?? {};
  const used = new Set<string>();
  // Swapping to a room: words that only name the old room don't count.
  const roomWords = new Set(area ? words(String((hass as { areas?: Record<string, { name?: string }> } | undefined)?.areas?.[area]?.name ?? area)) : []);
  for (const s of slots) {
    if (states[s.id] && !area) {
      out[s.id] = s.id;
      used.add(s.id);
      continue;
    }
    const want = new Set([...words(s.id), ...words(s.label ?? "")]);
    let best = "";
    let score = -Infinity;
    for (const [id, st] of Object.entries(states)) {
      if (!id.startsWith(`${s.domain}.`)) continue;
      const dc = st.attributes?.device_class as string | undefined;
      let n = 0;
      if (s.device_class) n += dc === s.device_class ? 5 : -5;
      for (const w of [...words(id), ...words(String(st.attributes?.friendly_name ?? ""))]) if (want.has(w) && !roomWords.has(w)) n += 2;
      if (area) n += areaOf(id, hass) === area ? 12 : -12;
      if (swap && id === s.id) n -= 20;
      if (used.has(id)) {
        // An optional slot is better left empty than given an entity another slot already uses.
        if (s.optional) continue;
        n -= 4;
      }
      if (st.state === "unavailable") n -= 1;
      if (n > score) (score = n), (best = id);
    }
    out[s.id] = best;
    if (best) used.add(best);
  }
  return out;
}

/** The area an entity is in: its own, or its device's. */
export function areaOf(id: string, hass?: Hass): string | undefined {
  const h = hass as { entities?: Record<string, { area_id?: string | null; device_id?: string | null }>; devices?: Record<string, { area_id?: string | null }> } | undefined;
  const e = h?.entities?.[id];
  if (!e) return undefined;
  return e.area_id ?? (e.device_id ? h?.devices?.[e.device_id]?.area_id ?? undefined : undefined) ?? undefined;
}

/** The card config of a design, pointed at the given entities and files. */
export function designConfig(file: DesignFile, map: Record<string, string>, urls: Record<string, string>): LayerCardConfig {
  // Optional entities left empty take the layers that use them away.
  const skip = file.slots.filter((s) => s.optional && !map[s.id]).map((s) => s.id);
  if (skip.length) file = { ...file, config: { ...file.config, layers: file.config.layers.filter((l) => !entitiesIn(l).some((id) => skip.includes(id))) } };
  const withFiles = replaceAssets(file.config, {
    ...Object.fromEntries(Object.entries(file.assets ?? {}).map(([k, a]) => [k, a.url ?? a.data ?? ""])),
    ...urls,
  });
  const cfg = replaceEntities(withFiles, map) as LayerCardConfig;
  return { ...cfg, type: "custom:layer-card", layers: cfg.layers ?? [] };
}

/** Checks that a parsed file is a design file. */
export function isDesignFile(v: unknown): v is DesignFile {
  const d = v as DesignFile;
  return !!d && typeof d === "object" && d.layer_card_design === 1 && !!d.config && Array.isArray(d.config.layers);
}

/** Reads a file people chose: a design file, or a plain Layer Card config in JSON. */
export function parseDesign(text: string, hass?: Hass): DesignFile {
  let v: unknown;
  try {
    v = JSON.parse(text);
  } catch {
    throw new Error("That file isn't a Layer Card design (not JSON)");
  }
  if (isDesignFile(v)) return { ...v, slots: v.slots ?? [], assets: v.assets ?? {} };
  const c = v as LayerCardConfig;
  if (c && Array.isArray(c.layers)) return { layer_card_design: 1, name: "Imported card", config: c, slots: slotsFor(c, hass), assets: {} };
  throw new Error("That file isn't a Layer Card design");
}

export function slotsFor(config: unknown, hass?: Hass): DesignSlot[] {
  return entitiesIn(config).map((id) => {
    const st = hass?.states?.[id];
    return {
      id,
      domain: id.split(".")[0],
      ...(st?.attributes?.friendly_name ? { label: String(st.attributes.friendly_name) } : {}),
      ...(st?.attributes?.device_class ? { device_class: String(st.attributes.device_class) } : {}),
    };
  });
}

type Fetcher = { fetchWithAuth?: (path: string, init?: RequestInit) => Promise<Response>; callWS?: <T>(m: Record<string, unknown>) => Promise<T> };

function blobToDataUrl(b: Blob): Promise<string> {
  return new Promise((ok, bad) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result));
    r.onerror = () => bad(r.error);
    r.readAsDataURL(b);
  });
}

async function fetchLocal(url: string, hass: Fetcher): Promise<Blob> {
  let path = url;
  if (url.startsWith("media-source://")) {
    if (!hass.callWS) throw new Error("no connection");
    path = (await hass.callWS<{ url: string }>({ type: "media_source/resolve_media", media_content_id: url })).url;
  }
  const r = hass.fetchWithAuth && path.startsWith("/api/") ? await hass.fetchWithAuth(path) : await fetch(path);
  if (!r.ok) throw new Error(`${r.status}`);
  return r.blob();
}

/**
 * Packs a card into a design file: the pictures and videos stored on Home Assistant go inside it, and the
 * entities it uses are listed so they can be swapped on import. Returns the files it could not pack.
 */
export async function exportDesign(config: LayerCardConfig, hass: Hass | undefined, name: string): Promise<{ file: DesignFile; skipped: string[] }> {
  const { type: _t, ...rest } = config;
  const found = new Map<string, string>();
  mapStrings(rest, (s) => {
    if (LOCAL_FILE.test(s) && !s.includes("{{") && !found.has(s)) found.set(s, `${found.size + 1}`);
    return s;
  });
  const assets: Record<string, DesignAsset> = {};
  const skipped: string[] = [];
  const keep: Record<string, string> = {};
  for (const [url, key] of found) {
    try {
      const b = await fetchLocal(url, (hass ?? {}) as Fetcher);
      if (b.size > MAX_ASSET) throw new Error("too big");
      assets[key] = { name: url.split(/[/?#]/).filter(Boolean).pop(), type: b.type, data: await blobToDataUrl(b) };
      keep[url] = `${ASSET_PREFIX}${key}`;
    } catch {
      skipped.push(url);
    }
  }
  const packed = mapStrings(rest, (s) => keep[s] ?? s);
  return { file: { layer_card_design: 1, name, config: packed, slots: slotsFor(rest, hass), assets }, skipped };
}

/** Turns a packed file back into a File for uploading. */
export function assetFile(a: DesignAsset, key: string): File | undefined {
  const m = /^data:([^;,]*)(;base64)?,(.*)$/s.exec(a.data ?? "");
  if (!m) return undefined;
  const bin = m[2] ? atob(m[3]) : decodeURIComponent(m[3]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const type = m[1] || a.type || "application/octet-stream";
  return new File([bytes], a.name || `${key}.${type.split("/")[1] ?? "bin"}`, { type });
}

/** File name for a download, from the design's name. */
export function designFileName(name: string): string {
  return `${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "design"}.layercard.json`;
}
