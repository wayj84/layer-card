import type { LayerCardConfig, LayerConfig } from "./types";

/** One layer's share of the work a wall tablet does to show the card. */
export interface PerfItem {
  index: number;
  name: string;
  cost: number;
  why: string[];
  tip?: string;
}

export interface PerfReport {
  score: number;
  level: "light" | "medium" | "heavy";
  items: PerfItem[];
}

/** Bytes a picture took to load, when the browser has already fetched it (0 when unknown). */
function pictureBytes(url: string | undefined): number {
  if (!url || typeof performance === "undefined" || !performance.getEntriesByName) return 0;
  try {
    const abs = new URL(url, location.href).href;
    const e = performance.getEntriesByName(abs)[0] as PerformanceResourceTiming | undefined;
    return e ? e.decodedBodySize || e.encodedBodySize || e.transferSize || 0 : 0;
  } catch {
    return 0;
  }
}

const mb = (n: number) => `${(n / 1048576).toFixed(1)} MB`;

function layerCost(l: LayerConfig): { cost: number; why: string[]; tip?: string } {
  let cost = 1;
  const why: string[] = [];
  let tip: string | undefined;
  const fx = Array.isArray(l.effects) ? l.effects : [];
  const blurs = fx.filter((e) => e && e.type === "backdrop_blur").length + (/backdrop-filter/.test(String(l.css ?? "")) ? 1 : 0);
  if (blurs) {
    cost += 6 * blurs;
    why.push(blurs > 1 ? `${blurs} background blurs` : "background blur");
    tip = "Background blur redraws whatever is behind on every change. A see-through colour looks close and costs little.";
  }
  const filters = fx.filter((e) => e && /blur|shadow|glow|stroke/.test(String(e.type)) && e.type !== "backdrop_blur").length;
  if (filters) {
    cost += 1.5 * filters;
    why.push(`${filters} effect${filters > 1 ? "s" : ""}`);
  }
  if (l.video) {
    const live = /camera|webrtc|go2rtc|youtube/.test(String(l.video.source ?? ""));
    cost += live ? 10 : 8;
    why.push(live ? "live stream" : "video");
    tip ??= "Videos and streams keep the tablet busy all the time. Hide them with a condition when nobody's looking.";
  }
  if (l.background_video) {
    cost += 8;
    why.push("video background");
  }
  const pic = l.picture?.url ?? l.background_image?.url;
  if (pic) {
    const bytes = pictureBytes(pic);
    cost += 1 + Math.min(10, bytes / 524288);
    if (bytes > 1572864) {
      why.push(`picture ${mb(bytes)}`);
      tip ??= `This picture is ${mb(bytes)}. Saving it at the screen's size (about 1.5 MB or less) loads faster and uses less memory.`;
    } else why.push("picture");
  }
  if (l.animation && (l.animation as { type?: string }).type && (l.animation as { type?: string }).type !== "none") {
    const loop = (l.animation as { repeat?: unknown }).repeat === "infinite" || /pulse|spin|float|glow|breathe|shimmer/.test(String((l.animation as { type?: string }).type));
    cost += loop ? 3 : 1;
    why.push(loop ? "looping animation" : "animation");
  }
  if (l.blend_mode && l.blend_mode !== "normal") {
    cost += 1;
    why.push(`${l.blend_mode} blend`);
  }
  if (l.card) cost += 1.5;
  return { cost, why, tip };
}

/** How heavy a card is for a wall tablet, and which layers weigh the most. */
export function analysePerformance(config: LayerCardConfig): PerfReport {
  const layers = config.layers ?? [];
  const items: PerfItem[] = layers.map((l, index) => {
    const c = layerCost(l);
    return { index, name: l.name ?? `Layer ${index + 1}`, ...c };
  });
  let score = items.reduce((n, x) => n + x.cost, 0);
  if (config.background_video) score += 8;
  const bgBytes = pictureBytes(config.background_image?.url);
  score += config.background_image ? 1 + Math.min(10, bgBytes / 524288) : 0;
  const level = score < 45 ? "light" : score < 90 ? "medium" : "heavy";
  return { score, level, items: items.filter((x) => x.why.length).sort((a, b) => b.cost - a.cost) };
}
