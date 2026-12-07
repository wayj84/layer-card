/** Small colour helpers for automatic text colour. */

let ctx: CanvasRenderingContext2D | null | undefined;
const cache = new Map<string, [number, number, number, number] | null>();

/** Parses any CSS colour into [r, g, b, a] (0-255, a 0-1); null if it can't be read (e.g. a var()). */
export function parseColor(c: string | undefined): [number, number, number, number] | null {
  if (!c) return null;
  const key = c.trim().toLowerCase();
  if (cache.has(key)) return cache.get(key)!;
  let out: [number, number, number, number] | null = null;
  const hex = /^#([0-9a-f]{3,8})$/.exec(key);
  if (hex) {
    let h = hex[1];
    if (h.length <= 4) h = [...h].map((x) => x + x).join("");
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16);
    out = [n(0), n(2), n(4), h.length >= 8 ? n(6) / 255 : 1];
  } else if (!key.includes("var(")) {
    const m = /^rgba?\(([^)]+)\)$/.exec(key);
    if (m) {
      const p = m[1].split(/[\s,/]+/).filter(Boolean).map((x) => (x.endsWith("%") ? (parseFloat(x) / 100) * 255 : parseFloat(x)));
      const a = m[1].split(/[\s,/]+/).filter(Boolean)[3];
      out = [p[0], p[1], p[2], a === undefined ? 1 : a.endsWith("%") ? parseFloat(a) / 100 : parseFloat(a)];
    } else if (typeof document !== "undefined") {
      if (ctx === undefined) ctx = document.createElement("canvas").getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#010203";
        ctx.fillStyle = key;
        const v = String(ctx.fillStyle);
        if (v !== "#010203" || key === "#010203") out = v.startsWith("#") ? parseColor(v) : parseColor(v.replace(/\s+/g, ""));
      }
    }
  }
  cache.set(key, out);
  return out;
}

/** Relative brightness 0 (black) to 1 (white). */
export function luminance(rgb: [number, number, number, number] | number[]): number {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
}

const pics = new Map<string, number | null | "loading">();
const waiting = new Map<string, Set<() => void>>();

/**
 * Average brightness of a picture, sampled on a tiny canvas. Works only when the picture's server allows it
 * (same origin or CORS); otherwise null. Undefined while loading; `done` runs once it is known.
 */
export function pictureLuminance(url: string, done: () => void): number | null | undefined {
  const v = pics.get(url);
  if (v === "loading") {
    waiting.get(url)?.add(done);
    return undefined;
  }
  if (v !== undefined) return v;
  if (typeof Image === "undefined") return null;
  pics.set(url, "loading");
  waiting.set(url, new Set([done]));
  const finish = () => {
    const w = waiting.get(url);
    waiting.delete(url);
    w?.forEach((f) => f());
  };
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    try {
      const c = document.createElement("canvas");
      c.width = 16;
      c.height = 16;
      const g = c.getContext("2d")!;
      g.drawImage(img, 0, 0, 16, 16);
      const d = g.getImageData(0, 0, 16, 16).data;
      let sum = 0;
      for (let i = 0; i < d.length; i += 4) sum += luminance([d[i], d[i + 1], d[i + 2]]);
      pics.set(url, sum / (d.length / 4));
    } catch {
      pics.set(url, null);
    }
    finish();
  };
  img.onerror = () => {
    pics.set(url, null);
    finish();
  };
  img.src = url;
  return undefined;
}

const doms = new Map<string, string | null | "loading">();
const domWaiting = new Map<string, Set<() => void>>();

/**
 * The most dominant colour of a picture: the biggest group of similar colours, favouring vivid ones over greys,
 * near-black and near-white (like music apps tint the player from the album cover). Works only when the
 * picture's server allows it (same origin, such as Home Assistant's album art, or CORS); otherwise null.
 * Undefined while loading; `done` runs once it is known.
 */
export function pictureDominant(url: string, done: () => void): string | null | undefined {
  const v = doms.get(url);
  if (v === "loading") {
    domWaiting.get(url)?.add(done);
    return undefined;
  }
  if (v !== undefined) return v;
  if (typeof Image === "undefined") return null;
  doms.set(url, "loading");
  domWaiting.set(url, new Set([done]));
  const finish = (c: string | null) => {
    doms.set(url, c);
    const w = domWaiting.get(url);
    domWaiting.delete(url);
    w?.forEach((f) => f());
  };
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    try {
      const n = 48;
      const c = document.createElement("canvas");
      c.width = n;
      c.height = n;
      const g = c.getContext("2d", { willReadFrequently: true })!;
      g.drawImage(img, 0, 0, n, n);
      finish(dominantOf(g.getImageData(0, 0, n, n).data));
    } catch {
      finish(null);
    }
  };
  img.onerror = () => finish(null);
  img.src = url;
  return undefined;
}

/** The dominant colour of RGBA pixel data, as #rrggbb. */
export function dominantOf(d: Uint8ClampedArray | number[]): string | null {
  const buckets = new Map<number, { n: number; r: number; g: number; b: number; w: number }>();
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 128) continue;
    const r = d[i], g = d[i + 1], b = d[i + 2];
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const light = (max + min) / 510;
    const sat = max === min ? 0 : (max - min) / (255 - Math.abs(max + min - 255));
    // Vivid colours count more; very dark and very light pixels count less.
    const w = (0.15 + sat) * (light < 0.08 || light > 0.94 ? 0.2 : 1);
    const k = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
    const e = buckets.get(k) ?? { n: 0, r: 0, g: 0, b: 0, w: 0 };
    e.n++;
    e.r += r;
    e.g += g;
    e.b += b;
    e.w += w;
    buckets.set(k, e);
  }
  let best: { n: number; r: number; g: number; b: number; w: number } | undefined;
  for (const e of buckets.values()) if (!best || e.w > best.w) best = e;
  if (!best) return null;
  const h = (x: number) => Math.round(x / best!.n).toString(16).padStart(2, "0");
  return `#${h(best.r)}${h(best.g)}${h(best.b)}`;
}
