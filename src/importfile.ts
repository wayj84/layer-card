/**
 * Layered file import: a Photoshop file (PSD) or an SVG exported from Figma, Sketch, Illustrator or
 * Inkscape becomes one Layer Card layer per layer of the file, in the same places.
 */

export interface ImportRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export type ImportItem =
  | { kind: "folder"; id: string; name: string; parent?: string; hidden?: boolean; opacity?: number }
  | { kind: "picture"; name: string; parent?: string; rect: ImportRect; blob: Blob; ext: string; hidden?: boolean; opacity?: number; blend?: string }
  | {
      kind: "text";
      name: string;
      parent?: string;
      rect: ImportRect;
      text: string;
      size?: number;
      color?: string;
      font?: string;
      weight?: number;
      align?: "left" | "center" | "right";
      hidden?: boolean;
      opacity?: number;
    };

export interface ImportResult {
  width: number;
  height: number;
  items: ImportItem[];
}

/** ag-psd (MIT) reads PSD files; it is loaded only when a PSD is imported, to keep the card small. */
export const PSD_LIB = "https://cdn.jsdelivr.net/npm/ag-psd@34.2.5/+esm";

type PsdColor = { r?: number; g?: number; b?: number; fr?: number; fg?: number; fb?: number };
type PsdLayer = {
  name?: string;
  top?: number;
  left?: number;
  bottom?: number;
  right?: number;
  hidden?: boolean;
  opacity?: number;
  blendMode?: string;
  canvas?: HTMLCanvasElement;
  children?: PsdLayer[];
  text?: {
    text: string;
    transform?: number[];
    style?: { font?: { name: string }; fontSize?: number; fillColor?: PsdColor; fauxBold?: boolean };
    paragraphStyle?: { justification?: string };
  };
};
type Psd = { width: number; height: number; children?: PsdLayer[] };
type PsdLib = { readPsd(buf: ArrayBuffer, o?: Record<string, unknown>): Psd };

/** Photoshop's blend modes that CSS has too. */
const BLENDS: Record<string, string> = {
  multiply: "multiply", screen: "screen", overlay: "overlay", darken: "darken", lighten: "lighten",
  "color dodge": "color-dodge", "color burn": "color-burn", "hard light": "hard-light", "soft light": "soft-light",
  difference: "difference", exclusion: "exclusion", hue: "hue", saturation: "saturation", color: "color", luminosity: "luminosity",
};

const hex2 = (n: number) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0");
export function psdColor(c: PsdColor | undefined): string | undefined {
  if (!c) return undefined;
  if (c.fr !== undefined) return `#${hex2(c.fr * 255)}${hex2((c.fg ?? 0) * 255)}${hex2((c.fb ?? 0) * 255)}`;
  if (c.r !== undefined) return `#${hex2(c.r)}${hex2(c.g ?? 0)}${hex2(c.b ?? 0)}`;
  return undefined;
}

/** "Roboto-Bold" → font "Roboto", weight 700. */
export function psdFont(name: string | undefined): { font?: string; weight?: number } {
  if (!name) return {};
  const [fam, style = ""] = name.split("-");
  const s = style.toLowerCase();
  const weight = /black|heavy/.test(s) ? 900 : /extrabold|ultrabold/.test(s) ? 800 : /semibold|demibold/.test(s) ? 600 : /bold/.test(s) ? 700
    : /medium/.test(s) ? 500 : /extralight|ultralight/.test(s) ? 200 : /light/.test(s) ? 300 : /thin/.test(s) ? 100 : undefined;
  const font = fam.replace(/MT$|PS$/, "").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return { font: font || undefined, weight };
}

const toBlob = (c: HTMLCanvasElement) =>
  new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("Couldn't save a layer as a picture"))), "image/png"));

/** Reads a PSD into import items. `lib` is ag-psd (loaded from the CDN unless given). */
export async function readPsdFile(buf: ArrayBuffer, lib?: PsdLib, keepText = true): Promise<ImportResult> {
  const psd = (lib ?? (await loadPsdLib())).readPsd(buf, { skipThumbnail: true, skipCompositeImageData: true, skipLinkedFilesData: true });
  const items: ImportItem[] = [];
  let n = 0;
  const walk = async (layers: PsdLayer[], parent?: string) => {
    for (const l of layers) {
      const name = l.name || "Layer";
      const opacity = l.opacity !== undefined && l.opacity < 1 ? Math.round(l.opacity * 100) / 100 : undefined;
      if (l.children) {
        const id = `psd_${++n}`;
        items.push({ kind: "folder", id, name, parent, hidden: l.hidden || undefined, opacity });
        await walk(l.children, id);
        continue;
      }
      const rect = { left: l.left ?? 0, top: l.top ?? 0, width: (l.right ?? 0) - (l.left ?? 0), height: (l.bottom ?? 0) - (l.top ?? 0) };
      if (rect.width <= 0 || rect.height <= 0) continue;
      if (keepText && l.text?.text?.trim()) {
        const st = l.text.style ?? {};
        const scale = Math.abs(l.text.transform?.[3] ?? 1) || 1;
        const j = l.text.paragraphStyle?.justification;
        items.push({
          kind: "text",
          name,
          parent,
          rect,
          text: l.text.text.replace(/\r/g, "\n").trim(),
          size: st.fontSize ? Math.round(st.fontSize * scale) : undefined,
          color: psdColor(st.fillColor),
          ...psdFont(st.font?.name),
          ...(st.fauxBold ? { weight: 700 } : {}),
          align: j === "center" ? "center" : j === "right" ? "right" : undefined,
          hidden: l.hidden || undefined,
          opacity,
        });
        continue;
      }
      if (!l.canvas) continue;
      items.push({ kind: "picture", name, parent, rect, blob: await toBlob(l.canvas), ext: "png", hidden: l.hidden || undefined, opacity, blend: BLENDS[l.blendMode ?? ""] });
    }
  };
  await walk(psd.children ?? []);
  return { width: psd.width, height: psd.height, items };
}

export async function loadPsdLib(): Promise<PsdLib> {
  const url = (window as unknown as { __layerCardPsdLib?: string }).__layerCardPsdLib ?? PSD_LIB;
  try {
    const m = (await import(/* @vite-ignore */ /* webpackIgnore: true */ url)) as PsdLib & { default?: PsdLib };
    const lib = typeof m.readPsd === "function" ? m : m.default;
    if (!lib || typeof lib.readPsd !== "function") throw new Error("bad module");
    return lib;
  } catch {
    throw new Error("Couldn't load the PSD reader (it comes from cdn.jsdelivr.net). Check the internet connection and try again.");
  }
}

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Reads an SVG into import items: each top-level shape or group becomes a picture of its own, and text
 * that wasn't turned into outlines becomes a text layer. Wrapper groups (Figma puts the frame in one)
 * are opened. Needs a document to measure the shapes in.
 */
export async function readSvgFile(source: string): Promise<ImportResult> {
  const doc = new DOMParser().parseFromString(source, "image/svg+xml");
  const root = doc.documentElement as unknown as SVGSVGElement;
  if (root.nodeName !== "svg" || doc.querySelector("parsererror")) throw new Error("This isn't an SVG file Layer Card can read.");
  const vb = (root.getAttribute("viewBox") ?? "").split(/[\s,]+/).map(Number);
  const width = vb.length === 4 && vb[2] > 0 ? vb[2] : parseFloat(root.getAttribute("width") ?? "") || 1000;
  const height = vb.length === 4 && vb[3] > 0 ? vb[3] : parseFloat(root.getAttribute("height") ?? "") || 1000;
  const ox = vb.length === 4 ? vb[0] : 0;
  const oy = vb.length === 4 ? vb[1] : 0;
  // Measure in the page, off screen.
  const host = document.createElementNS(SVG_NS, "svg");
  host.setAttribute("viewBox", `${ox} ${oy} ${width} ${height}`);
  host.setAttribute("width", String(width));
  host.setAttribute("height", String(height));
  host.setAttribute("style", "position:fixed;left:-99999px;top:0;visibility:hidden");
  for (const c of [...root.childNodes]) host.appendChild(document.importNode(c, true));
  document.body.appendChild(host);
  try {
    const defs = [...host.querySelectorAll(":scope > defs, :scope > style")].map((d) => d.outerHTML).join("");
    const shapes = (el: Element) => [...el.children].filter((c) => !/^(defs|style|title|desc|metadata|clipPath|mask|linearGradient|radialGradient|filter|pattern|symbol)$/i.test(c.localName));
    let top: Element[] = shapes(host);
    // Open wrapper groups: one group holding everything (Figma's frame), maybe with a background rect.
    const wrapper: { clip?: string; mask?: string } = {};
    for (let k = 0; k < 4; k++) {
      const gs = top.filter((c) => c.localName === "g");
      if (gs.length === 1 && top.length <= 2 && shapes(gs[0]).length > 1) {
        const g = gs[0];
        if (g.getAttribute("clip-path")) wrapper.clip = g.getAttribute("clip-path")!;
        const bg = top.filter((c) => c !== g);
        top = [...bg, ...shapes(g)];
        if (g.getAttribute("transform")) break;
      } else break;
    }
    const hr = host.getBoundingClientRect();
    const sx = width / (hr.width || width);
    const sy = height / (hr.height || height);
    const items: ImportItem[] = [];
    let n = 0;
    for (const el of top) {
      const r = (el as SVGGraphicsElement).getBoundingClientRect?.();
      if (!r || r.width <= 0 || r.height <= 0) continue;
      const rect = { left: (r.left - hr.left) * sx, top: (r.top - hr.top) * sy, width: r.width * sx, height: r.height * sy };
      const name = el.getAttribute("id")?.replace(/_\d+$/, "").replace(/_/g, " ") || el.getAttribute("data-name") || `${el.localName === "g" ? "Group" : el.localName} ${++n}`;
      if (el.localName === "text" && el.textContent?.trim()) {
        const cs = getComputedStyle(el);
        items.push({
          kind: "text",
          name: el.textContent.trim().slice(0, 30),
          rect,
          text: el.textContent.trim(),
          size: Math.round(parseFloat(cs.fontSize) || 16),
          color: el.getAttribute("fill") ?? undefined,
          font: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim() || undefined,
          weight: Number(cs.fontWeight) || undefined,
        });
        continue;
      }
      // A picture of just this element: the same coordinates, cropped to its box.
      const pad = 1;
      const x = ox + rect.left - pad, y = oy + rect.top - pad, w = rect.width + pad * 2, h = rect.height + pad * 2;
      const svg = `<svg xmlns="${SVG_NS}" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">${defs}${el.outerHTML}</svg>`;
      items.push({
        kind: "picture",
        name,
        rect: { left: rect.left - pad, top: rect.top - pad, width: w, height: h },
        blob: await svgToPng(svg, w, h),
        ext: "png",
      });
    }
    return { width, height, items };
  } finally {
    host.remove();
  }
}

/** Home Assistant's picture upload takes PNG, not SVG: draws the SVG at twice its size. */
export async function svgToPng(svg: string, w: number, h: number, scale = 2): Promise<Blob> {
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const im = new Image();
    await new Promise<void>((res, rej) => {
      im.onload = () => res();
      im.onerror = () => rej(new Error("Couldn't draw part of the SVG"));
      im.src = url;
    });
    const k = Math.min(scale, 4096 / Math.max(w, h, 1));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w * k));
    c.height = Math.max(1, Math.round(h * k));
    c.getContext("2d")!.drawImage(im, 0, 0, c.width, c.height);
    return await toBlob(c);
  } finally {
    URL.revokeObjectURL(url);
  }
}
