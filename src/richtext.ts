/**
 * Rich text for text layers: a small, safe subset of HTML (bold, italic, underline, strike, fonts, sizes, colours,
 * per-line alignment) around {{ }} values. Plain text without tags keeps working as before.
 */

const TAGS = new Set(["B", "STRONG", "I", "EM", "U", "S", "STRIKE", "BR", "DIV", "P", "SPAN", "FONT"]);
const STYLES = new Set([
  "font-family", "font-size", "color", "font-weight", "font-style", "text-decoration", "text-decoration-line",
  "text-align", "background-color", "letter-spacing",
]);

/** Whether text content uses rich formatting (any of the allowed tags). */
export function isRich(t: string | undefined): boolean {
  return !!t && /<\/?(b|strong|i|em|u|s|strike|br|div|p|span|font)\b/i.test(t);
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function cleanStyle(style: string): string {
  const out: string[] = [];
  for (const part of style.split(";")) {
    const i = part.indexOf(":");
    if (i < 0) continue;
    const k = part.slice(0, i).trim().toLowerCase();
    const v = part.slice(i + 1).trim();
    if (!STYLES.has(k) || !v || /url\(|expression|javascript:|[<>]/i.test(v)) continue;
    out.push(`${k}: ${v}`);
  }
  return out.join("; ");
}

const FONT_SIZES: Record<string, string> = { "1": "10px", "2": "13px", "3": "16px", "4": "18px", "5": "24px", "6": "32px", "7": "48px" };

function cleanNode(n: Node, doc: Document): Node[] {
  if (n.nodeType === 3) return [doc.createTextNode(n.textContent ?? "")];
  if (n.nodeType !== 1) return [];
  const el = n as HTMLElement;
  const kids = [...el.childNodes].flatMap((c) => cleanNode(c, doc));
  // Value blocks from the editor become {{ }} again.
  if (el.dataset?.expr) return [doc.createTextNode(`{{ ${el.dataset.expr} }}`)];
  if (!TAGS.has(el.tagName)) return kids;
  let tag = el.tagName.toLowerCase();
  let style = cleanStyle(el.getAttribute("style") ?? "");
  if (tag === "font") {
    // Old-style <font> from the browser's editing commands.
    const extra: string[] = [];
    const face = el.getAttribute("face");
    const color = el.getAttribute("color");
    const size = el.getAttribute("size");
    if (face) extra.push(`font-family: ${face}`);
    if (color) extra.push(`color: ${color}`);
    if (size && FONT_SIZES[size]) extra.push(`font-size: ${FONT_SIZES[size]}`);
    style = cleanStyle([style, ...extra].filter(Boolean).join("; "));
    tag = "span";
  }
  if (tag === "p") tag = "div";
  const out = doc.createElement(tag);
  if (style) out.setAttribute("style", style);
  for (const k of kids) out.appendChild(k);
  if (tag === "span" && !style) return kids;
  return [out];
}

const cache = new Map<string, string>();

/** Keeps only the allowed tags and styles. Values ({{ }}) stay as text. */
export function sanitizeRich(t: string): string {
  const hit = cache.get(t);
  if (hit !== undefined) return hit;
  let out: string;
  if (typeof DOMParser === "undefined") out = t.replace(/<[^>]*>/g, "");
  else {
    const doc = new DOMParser().parseFromString(`<body>${t}</body>`, "text/html");
    const box = doc.createElement("div");
    for (const c of [...doc.body.childNodes].flatMap((c) => cleanNode(c, doc))) box.appendChild(c);
    out = box.innerHTML;
  }
  if (cache.size > 200) cache.clear();
  cache.set(t, out);
  return out;
}

/** Popular Google Fonts offered in the font menu. Any other Google Font name can be typed. */
export const GOOGLE_FONTS = [
  "Roboto", "Open Sans", "Lato", "Montserrat", "Poppins", "Inter", "Raleway", "Nunito", "Oswald", "Playfair Display",
  "Merriweather", "Source Sans 3", "Ubuntu", "Rubik", "Work Sans", "Quicksand", "Mulish", "Barlow", "Bebas Neue",
  "Anton", "Archivo", "Josefin Sans", "Kanit", "Fira Sans", "PT Serif", "Lora", "Libre Baskerville", "DM Sans",
  "DM Serif Display", "Manrope", "Space Grotesk", "Outfit", "Lexend", "Comfortaa", "Pacifico", "Lobster", "Dancing Script",
  "Caveat", "Shadows Into Light", "Permanent Marker", "Satisfy", "Great Vibes", "Righteous", "Orbitron", "Audiowide",
  "Press Start 2P", "VT323", "Share Tech Mono", "Roboto Mono", "JetBrains Mono", "Abril Fatface", "Alfa Slab One",
  "Teko", "Exo 2", "Cinzel",
];

/** Fonts the device already has: never fetched. */
const SYSTEM = new Set(["system-ui", "sans-serif", "serif", "monospace", "cursive", "fantasy", "arial", "helvetica",
  "georgia", "times new roman", "courier new", "verdana", "tahoma", "trebuchet ms", "impact", "inherit", "initial"]);

const loaded = new Set<string>();

/** Whether a font name is a Google Font to fetch (not a system or theme font). */
export function isWebFont(raw: string): boolean {
  const name = raw.trim().replace(/^['"]|['"]$/g, "");
  return !!name && !name.startsWith("var(") && !SYSTEM.has(name.toLowerCase());
}

/** Loads Google Fonts by name (once each) so text in them shows. Needs internet on the device. */
export function ensureFonts(names: Iterable<string>): void {
  if (typeof document === "undefined") return;
  const want: string[] = [];
  for (const raw of names) {
    const name = raw.trim().replace(/^['"]|['"]$/g, "");
    if (!name || name.startsWith("var(") || SYSTEM.has(name.toLowerCase()) || loaded.has(name)) continue;
    loaded.add(name);
    want.push(name);
  }
  if (!want.length) return;
  // One link per font: Google answers an error for the whole request if any one name is unknown.
  for (const f of want) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f).replace(/%20/g, "+")}&display=swap`;
    document.head.appendChild(link);
  }
}

/** Font names used in text: the layer's own font plus any in the rich text. */
export function fontsIn(content: string | undefined, base?: string): string[] {
  const out: string[] = [];
  if (base) out.push(base.split(",")[0]);
  for (const m of (content ?? "").matchAll(/font-family:\s*([^;"]+|"[^"]+")/gi)) out.push(m[1].split(",")[0].replace(/&quot;/g, ""));
  for (const m of (content ?? "").matchAll(/face="([^"]+)"/gi)) out.push(m[1].split(",")[0]);
  return out;
}
