import type { LayerConfig } from "./types";

/** The camera a layer's card shows, if it is a camera card (built-in, WebRTC, Frigate or similar). */
export function cameraOf(l: LayerConfig): string | undefined {
  const c = l.card as Record<string, unknown> | undefined;
  if (!c) return undefined;
  for (const k of ["camera_image", "camera_entity", "entity"]) {
    const v = c[k];
    if (typeof v === "string" && v.startsWith("camera.")) return v;
  }
  const t = String(c.type ?? "");
  if (/webrtc|frigate|advanced-camera|camera/i.test(t)) {
    const cams = (c.cameras as { camera_entity?: string }[] | undefined)?.[0]?.camera_entity;
    if (cams) return cams;
    if (typeof c.entity === "string") return c.entity;
  }
  return undefined;
}

