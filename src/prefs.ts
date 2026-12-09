import type { Hass, LayerConfig } from "./types";

/** A named text style: one click gives a text layer this size, weight and font. */
export interface TextStyle {
  size: number;
  weight: number;
  font?: string;
  line_height?: number;
  letter_spacing?: number;
}

/** The look new layers start with. */
export interface NewLayerLook {
  font?: string;
  text_color?: string;
  accent?: string;
  /** Background of new controls, cards and pills. */
  background?: string;
  radius?: number;
  shadow?: boolean;
}

/**
 * The person's own editor preferences, the same in every Layer Card. Kept in their Home Assistant
 * account (frontend user data), so the PC, the iPad and the phone share them; this browser keeps a copy.
 */
export interface Prefs {
  grid?: number;
  rulers?: boolean;
  /** Snap layers to each other's edges and centres while dragging. */
  snap?: boolean;
  /** New positions and sizes in % (follow the card's size) or px. */
  units?: "%" | "px";
  look?: NewLayerLook;
  text_styles?: Record<string, TextStyle>;
  styles?: Record<string, Partial<LayerConfig>>;
  /** Favourite fonts, shown first. */
  fonts?: string[];
}

export const DEFAULT_TEXT_STYLES: Record<string, TextStyle> = {
  Title: { size: 44, weight: 600, line_height: 1.1 },
  Heading: { size: 28, weight: 600, line_height: 1.15 },
  Body: { size: 16, weight: 400, line_height: 1.35 },
  Caption: { size: 12, weight: 500, line_height: 1.3, letter_spacing: 0.5 },
};

const KEY = "layer_card_prefs";
const LOCAL = "layer-card-prefs";
let cache: Prefs | undefined;
let loaded = false;
const listeners = new Set<() => void>();

function readLocal(): Prefs {
  try {
    const p = JSON.parse(localStorage.getItem(LOCAL) ?? "null") as Prefs | null;
    if (p) return p;
    // Older versions kept saved styles on their own.
    const styles = JSON.parse(localStorage.getItem("layer-card-styles") ?? "null");
    return styles ? { styles } : {};
  } catch {
    return {};
  }
}

export function prefs(): Prefs {
  if (!cache) cache = readLocal();
  return cache;
}

export function onPrefs(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

type Conn = { sendMessagePromise?: (m: Record<string, unknown>) => Promise<unknown> };

/** Loads the preferences kept in the Home Assistant account, once per page. */
export async function loadPrefs(hass: Hass | undefined): Promise<Prefs> {
  if (loaded || !hass) return prefs();
  loaded = true;
  const conn = (hass as unknown as { connection?: Conn }).connection;
  try {
    const r = (await conn?.sendMessagePromise?.({ type: "frontend/get_user_data", key: KEY })) as { value?: Prefs } | undefined;
    if (r?.value && typeof r.value === "object") {
      cache = { ...prefs(), ...r.value };
      try {
        localStorage.setItem(LOCAL, JSON.stringify(cache));
      } catch {
        /* private mode */
      }
      listeners.forEach((f) => f());
    }
  } catch {
    /* older Home Assistant, or no connection: this browser's copy is used */
  }
  return prefs();
}

/** Changes some preferences and saves them in this browser and in the Home Assistant account. */
export function savePrefs(hass: Hass | undefined, patch: Partial<Prefs>): void {
  cache = { ...prefs(), ...patch };
  for (const k of Object.keys(cache) as (keyof Prefs)[]) if (cache[k] === undefined) delete cache[k];
  try {
    localStorage.setItem(LOCAL, JSON.stringify(cache));
  } catch {
    /* private mode */
  }
  listeners.forEach((f) => f());
  const conn = (hass as unknown as { connection?: Conn } | undefined)?.connection;
  conn?.sendMessagePromise?.({ type: "frontend/set_user_data", key: KEY, value: cache })?.catch(() => undefined);
}

export function textStyles(): Record<string, TextStyle> {
  return { ...DEFAULT_TEXT_STYLES, ...(prefs().text_styles ?? {}) };
}
