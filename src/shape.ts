import { html, svg, type TemplateResult } from "lit";

/** A drawn shape instead of a card: a colour or gradient panel, an ellipse, a line, a star... */
export interface ShapeConfig {
  type: "rectangle" | "ellipse" | "line" | "triangle" | "polygon" | "star";
  /** Fill: a colour, or a gradient (overrides fill). */
  fill?: string;
  gradient?: GradientConfig;
  stroke?: string;
  stroke_width?: number;
  /** Corner radius for rectangles, in px. */
  radius?: number;
  /** Sides for polygons, points for stars. */
  sides?: number;
}

export interface GradientConfig {
  type?: "linear" | "radial" | "conic";
  angle?: number;
  /** Colours from start to end, evenly spaced unless stops are given. */
  colors: string[];
  /** Position of each colour along the gradient, 0 to 100. */
  stops?: number[];
}

export const SHAPES: Record<ShapeConfig["type"], string> = {
  rectangle: "Rectangle",
  ellipse: "Ellipse",
  line: "Line",
  triangle: "Triangle",
  polygon: "Polygon",
  star: "Star",
};

/** A colour faded to an opacity (0 to 1). */
export function fade(c: string, opacity: number | undefined): string {
  if (opacity === undefined || opacity >= 1) return c;
  return `color-mix(in srgb, ${c} ${Math.round(Math.max(0, opacity) * 1000) / 10}%, transparent)`;
}

export function gradientCss(g: GradientConfig | undefined, opacity?: number): string | undefined {
  const cols = (g?.colors ?? []).filter(Boolean).map((c) => fade(c, opacity));
  if (!g || cols.length === 0) return undefined;
  if (cols.length === 1) return cols[0];
  const st = g.stops;
  const list = cols.map((c, i) => (st && typeof st[i] === "number" ? `${c} ${st[i]}%` : c)).join(", ");
  if (g.type === "radial") return `radial-gradient(circle, ${list})`;
  if (g.type === "conic") return `conic-gradient(from ${Number(g.angle ?? 0)}deg, ${list})`;
  return `linear-gradient(${Number(g.angle ?? 180)}deg, ${list})`;
}

/** Points of a regular polygon or star in a 0..100 box. */
export function shapePoints(s: ShapeConfig): string {
  if (s.type === "triangle") return "50,0 100,100 0,100";
  const n = Math.max(3, Math.min(24, Math.round(Number(s.sides ?? (s.type === "star" ? 5 : 6)))));
  const pts: string[] = [];
  const count = s.type === "star" ? n * 2 : n;
  for (let i = 0; i < count; i++) {
    const r = s.type === "star" && i % 2 ? 20 : 50;
    const a = (Math.PI * 2 * i) / count - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

let gid = 0;

/** Renders a shape filling its layer box. */
export function renderShape(s: ShapeConfig): TemplateResult {
  const fill = gradientCss(s.gradient) ?? s.fill ?? "#03a9f4";
  const sw = Math.max(0, Number(s.stroke_width ?? 0));
  const stroke = s.stroke ?? "transparent";
  if (s.type === "rectangle" || s.type === "ellipse") {
    const radius = s.type === "ellipse" ? "50%" : `${Number(s.radius ?? 0)}px`;
    return html`<div class="shape" style="background:${fill};border-radius:${radius};${sw ? `border:${sw}px solid ${stroke};` : ""}"></div>`;
  }
  if (s.type === "line") {
    return html`<div class="shape" style="display:flex;align-items:center"><div style="width:100%;height:${Math.max(1, sw || 2)}px;background:${s.gradient ? fill : s.stroke ?? s.fill ?? "#fff"};border-radius:${Math.max(1, sw || 2)}px"></div></div>`;
  }
  // Polygons are drawn in SVG; a gradient fill uses the layer's CSS background clipped to the shape.
  const pts = shapePoints(s);
  if (s.gradient) {
    const clip = pts.split(" ").map((p) => p.split(",").map((n) => `${n}%`).join(" ")).join(", ");
    return html`<div class="shape" style="background:${fill};clip-path:polygon(${clip})"></div>`;
  }
  const id = `lc-shape-${++gid}`;
  return html`<svg class="shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-labelledby=${id}>
    ${svg`<polygon points=${pts} fill=${fill} stroke=${stroke} stroke-width=${sw} vector-effect="non-scaling-stroke" stroke-linejoin="round"></polygon>`}
  </svg>`;
}
