/**
 * Clipping masks: a layer shows only inside the shape, text or picture of the layer below it, as in Photoshop.
 * The base layer is turned into a CSS mask picture: an SVG of the shape, the picture itself, or the text drawn
 * in an SVG (with its web fonts inlined, since a mask picture can't load fonts from the page).
 */
import { shapePoints, type ShapeConfig } from "./shape";
import { isWebFont } from "./richtext";
import type { PictureConfig } from "./types";

const enc = (svg: string) => `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;

/** The mask for a shape filling a w × h box. */
export function shapeMask(s: ShapeConfig, w: number, h: number): string {
  let body: string;
  if (s.type === "rectangle") body = `<rect width='${w}' height='${h}' rx='${Math.min(Number(s.radius ?? 0), w / 2, h / 2)}'/>`;
  else if (s.type === "ellipse") body = `<ellipse cx='${w / 2}' cy='${h / 2}' rx='${w / 2}' ry='${h / 2}'/>`;
  else if (s.type === "line") {
    const t = Math.max(1, Number(s.stroke_width ?? 0) || 2);
    body = `<rect y='${(h - t) / 2}' width='${w}' height='${t}' rx='${t / 2}'/>`;
  } else {
    const pts = shapePoints(s)
      .split(" ")
      .map((p) => {
        const [x, y] = p.split(",").map(Number);
        return `${((x / 100) * w).toFixed(2)},${((y / 100) * h).toFixed(2)}`;
      })
      .join(" ");
    body = `<polygon points='${pts}'/>`;
  }
  return `${enc(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`)} 0 0 / 100% 100% no-repeat`;
}

/** The mask for a picture layer: the picture itself, placed the way the layer shows it. */
export function pictureMask(pc: PictureConfig, url: string): string {
  const size = pc.fit === "cover" ? "cover" : pc.fit === "stretch" ? "100% 100%" : "contain";
  return `url("${url.replace(/"/g, "%22")}") ${pc.position ?? "center"} / ${size} no-repeat`;
}

const faces = new Map<string, string | null>();
const waiting = new Map<string, Set<() => void>>();

function b64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

async function loadFace(name: string): Promise<string> {
  const r = await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(name).replace(/%20/g, "+")}:wght@400;700&display=swap`)
    .then((x) => (x.ok ? x : fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(name).replace(/%20/g, "+")}&display=swap`)));
  const css = await r.text();
  // Latin only: each script is its own block, and the rest would only make the mask bigger.
  const blocks = css.split(/(?=\/\*)/).filter((b) => /\/\*\s*latin\s*\*\//.test(b));
  let out = "";
  for (const b of blocks.length ? blocks : [css]) {
    const m = /url\((https:[^)]+)\)/.exec(b);
    if (!m) continue;
    const buf = await (await fetch(m[1])).arrayBuffer();
    out += b.replace(m[1], `data:font/woff2;base64,${b64(buf)}`);
  }
  return out;
}

/** @font-face rules with the fonts inlined, for the fonts that have loaded; `done` runs when more arrive. */
export function inlineFonts(names: string[], done: () => void): string {
  let css = "";
  for (const raw of names) {
    const n = raw.trim().replace(/^['"]|['"]$/g, "");
    if (!isWebFont(n)) continue;
    const v = faces.get(n);
    if (v === null) waiting.get(n)?.add(done);
    if (v === undefined) {
      faces.set(n, null);
      waiting.set(n, new Set([done]));
      loadFace(n)
        .then((c) => {
          faces.set(n, c);
          // Every card that asked while it was loading draws its mask again.
          for (const f of waiting.get(n) ?? []) f();
          waiting.delete(n);
        })
        .catch((e) => {
          console.warn("layer-card: font for clipping mask", n, e);
          faces.set(n, "");
        });
    } else if (v) css += v;
  }
  return css;
}

/** The mask for a text layer: its HTML drawn in black in a w × h SVG, with the text layer's own styles. */
export function textMask(html: string, style: string, fontCss: string, w: number, h: number): string {
  const box = document.createElement("div");
  box.innerHTML = html;
  const xhtml = new XMLSerializer().serializeToString(box).replace(/^<div[^>]*>/, "").replace(/<\/div>$/, "");
  const doc = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><foreignObject width='100%' height='100%'>`
    + `<div xmlns='http://www.w3.org/1999/xhtml' style='position:absolute;inset:0;display:flex;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.2;font-family:Roboto,sans-serif;${style.replace(/'/g, "&quot;")}'>`
    + `<style>${fontCss.replace(/</g, "")} *{color:#000 !important;text-shadow:none !important}</style><div style='width:100%'>${xhtml}</div></div>`
    + `</foreignObject></svg>`;
  return `${enc(doc)} 0 0 / 100% 100% no-repeat`;
}
