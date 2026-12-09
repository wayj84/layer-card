import type { Hass, LayerConfig } from "./types";

/**
 * Deconstruct: takes a card (a grid or a stack), a list of cards or a whole dashboard view, draws each
 * card off-screen at the width it would have, measures it, and returns one layer per card at the place
 * it had, so the layout stays the same but every piece can be moved and styled on its own.
 */

type Card = Record<string, unknown> & { type?: string };
interface Box {
  card: Card;
  x: number;
  y: number;
  w: number;
  h: number;
}

const GAP = 8;

interface Helpers {
  createCardElement(config: Card): HTMLElement & { hass?: Hass; getCardSize?: () => number | Promise<number>; getGridOptions?: () => { rows?: number | string } };
}

let helpers: Promise<Helpers | undefined> | undefined;
function cardHelpers(): Promise<Helpers | undefined> {
  const w = window as unknown as { loadCardHelpers?: () => Promise<Helpers> };
  helpers ??= w.loadCardHelpers ? w.loadCardHelpers().catch(() => undefined) : Promise.resolve(undefined);
  return helpers;
}

/** Height of one card drawn at a width; falls back to Home Assistant's own size estimate (50 px a unit). */
async function measure(card: Card, width: number, hass: Hass | undefined, stage: HTMLElement): Promise<number> {
  const h = await cardHelpers();
  if (!h) return 120;
  const el = h.createCardElement(card);
  if (hass) el.hass = hass;
  const box = document.createElement("div");
  box.style.cssText = `width:${width}px;position:absolute;left:0;top:0;`;
  box.appendChild(el);
  stage.appendChild(box);
  let px = 0;
  for (let k = 0; k < 20; k++) {
    await new Promise((r) => setTimeout(r, 50));
    const now = box.getBoundingClientRect().height;
    if (now > 0 && Math.abs(now - px) < 1 && k > 3) break;
    px = now;
  }
  if (px < 10) {
    try {
      const n = await el.getCardSize?.();
      if (n) px = n * 50;
    } catch {
      /* no estimate */
    }
  }
  box.remove();
  return Math.max(40, Math.round(px || 120));
}

/** Lays a card out at (x, y) with width w; stacks and grids are opened up, other cards are measured. */
async function place(card: Card, x: number, y: number, w: number, hass: Hass | undefined, stage: HTMLElement, out: Box[]): Promise<number> {
  const kids = Array.isArray(card.cards) ? (card.cards as Card[]) : [];
  if (card.type === "vertical-stack" && kids.length) {
    let yy = y;
    for (const c of kids) yy += (await place(c, x, yy, w, hass, stage, out)) + GAP;
    return yy - y - GAP;
  }
  if (card.type === "horizontal-stack" && kids.length) {
    const cw = (w - GAP * (kids.length - 1)) / kids.length;
    let tallest = 0;
    for (let k = 0; k < kids.length; k++) tallest = Math.max(tallest, await place(kids[k], x + k * (cw + GAP), y, cw, hass, stage, out));
    return tallest;
  }
  if (card.type === "grid" && kids.length) {
    const cols = Math.max(1, Math.min(kids.length, Number(card.columns) || 3));
    const cw = (w - GAP * (cols - 1)) / cols;
    const square = card.square !== false;
    let yy = y;
    for (let r = 0; r * cols < kids.length; r++) {
      let rowH = 0;
      const start = out.length;
      for (let k = 0; k < cols && r * cols + k < kids.length; k++) {
        const h = square ? cw : await place(kids[r * cols + k], x + k * (cw + GAP), yy, cw, hass, stage, out);
        if (square) out.push({ card: kids[r * cols + k], x: x + k * (cw + GAP), y: yy, w: cw, h: cw });
        rowH = Math.max(rowH, h);
      }
      // In a grid every card in a row is as tall as the tallest.
      for (let k = start; k < out.length; k++) if (out[k].y === yy && !square) out[k].h = Math.max(out[k].h, rowH);
      yy += rowH + GAP;
    }
    return yy - y - GAP;
  }
  const h = await measure(card, w, hass, stage);
  out.push({ card, x, y, w, h });
  return h;
}

/** Lays a whole view out: sections side by side, or masonry columns filled shortest first. */
async function placeView(view: Record<string, unknown>, width: number, hass: Hass | undefined, stage: HTMLElement, out: Box[]): Promise<number> {
  const sections = Array.isArray(view.sections) ? (view.sections as Record<string, unknown>[]) : undefined;
  if (sections?.length) {
    const cols = Math.max(1, Math.min(sections.length, Number(view.max_columns) || 4, Math.floor(width / 320) || 1));
    const sw = (width - GAP * 2 * (cols - 1)) / cols;
    const heights = new Array(cols).fill(0);
    for (const s of sections) {
      const col = heights.indexOf(Math.min(...heights));
      const sx = col * (sw + GAP * 2);
      let yy = heights[col];
      // A section is a 12-column grid; each card says how many columns and rows (56 px) it takes.
      const cards = Array.isArray(s.cards) ? (s.cards as Card[]) : [];
      let cx = 0;
      let rowH = 0;
      const unit = (sw - GAP * 11) / 12;
      for (const c of cards) {
        const go = (c.grid_options ?? {}) as { columns?: number | string; rows?: number | string };
        const span = go.columns === "full" ? 12 : Math.max(1, Math.min(12, Number(go.columns) || (c.type === "heading" ? 12 : c.type === "tile" ? 6 : 12)));
        if (cx + span > 12) {
          yy += rowH + GAP;
          cx = 0;
          rowH = 0;
        }
        const cw = span * unit + (span - 1) * GAP;
        const fixed = Number(go.rows);
        const h = fixed ? fixed * 56 + (fixed - 1) * GAP : await place(c, sx + cx * (unit + GAP), yy, cw, hass, stage, out);
        if (fixed) out.push({ card: c, x: sx + cx * (unit + GAP), y: yy, w: cw, h });
        rowH = Math.max(rowH, h);
        cx += span;
      }
      heights[col] = yy + rowH + GAP * 3;
    }
    return Math.max(...heights);
  }
  const cards = Array.isArray(view.cards) ? (view.cards as Card[]) : [];
  if (view.type === "panel" && cards[0]) return place(cards[0], 0, 0, width, hass, stage, out);
  const cols = Math.max(1, Math.min(cards.length, Math.floor(width / 400) || 1));
  const cw = (width - GAP * (cols - 1)) / cols;
  const heights = new Array(cols).fill(0);
  for (const c of cards) {
    const col = heights.indexOf(Math.min(...heights));
    heights[col] += (await place(c, col * (cw + GAP), heights[col], cw, hass, stage, out)) + GAP;
  }
  return Math.max(...heights);
}

export function isView(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v) && (Array.isArray((v as Record<string, unknown>).sections) || (Array.isArray((v as Record<string, unknown>).cards) && !(v as Card).type?.toString().includes("stack") && (v as Card).type !== "grid"));
}

/**
 * Turns pasted config into layers laid out like on the dashboard, in px for a canvas `width` wide.
 * Returns the layers and the height they need.
 */
export async function deconstruct(input: unknown, width: number, hass: Hass | undefined): Promise<{ layers: LayerConfig[]; height: number }> {
  const stage = document.createElement("div");
  stage.style.cssText = "position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;";
  document.body.appendChild(stage);
  const out: Box[] = [];
  let height = 0;
  try {
    // A dashboard's whole YAML: use its first view.
    const views = input && typeof input === "object" && Array.isArray((input as { views?: unknown }).views) ? (input as { views: Record<string, unknown>[] }).views : undefined;
    const src = views?.[0] ?? input;
    if (Array.isArray(src)) height = await placeView({ cards: src }, width, hass, stage, out);
    else if (isView(src)) height = await placeView(src, width, hass, stage, out);
    else if (src && typeof src === "object") height = await place(src as Card, 0, 0, width, hass, stage, out);
  } finally {
    stage.remove();
  }
  const layers = out.map((b, k): LayerConfig => ({
    name: String(b.card.name ?? b.card.title ?? b.card.entity ?? b.card.heading ?? `${b.card.type ?? "card"} ${k + 1}`).replace(/^custom:/, ""),
    card: b.card as LayerConfig["card"],
    x: `${Math.round(b.x)}px`,
    y: `${Math.round(b.y)}px`,
    width: `${Math.round(b.w)}px`,
    height: `${Math.round(b.h)}px`,
  }));
  return { layers, height: Math.round(height) };
}
