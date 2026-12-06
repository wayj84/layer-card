import { describe, expect, it } from "vitest";
import { designConfig, entitiesIn, parseDesign, renameIds, replaceEntities, suggestEntities } from "../src/design";
import { BUILTIN_TEMPLATES } from "../src/templates";
import type { Hass } from "../src/types";

const hass = {
  states: {
    "light.kitchen": { entity_id: "light.kitchen", state: "on", attributes: { friendly_name: "Kitchen light" } },
    "light.lounge": { entity_id: "light.lounge", state: "off", attributes: { friendly_name: "Lounge" } },
    "sensor.lounge_temp": { entity_id: "sensor.lounge_temp", state: "21", attributes: { device_class: "temperature" } },
    "sensor.lounge_hum": { entity_id: "sensor.lounge_hum", state: "50", attributes: { device_class: "humidity" } },
  },
} as unknown as Hass;

describe("design files", () => {
  it("finds entities in keys, templates and conditions but not file names", () => {
    const cfg = { layers: [{ text: { content: "{{ sensor.a.unit | round(1) }} {{ states('light.b') }}" }, picture: { url: "/local/light.jpg" }, visibility: [{ entity: "switch.c" }] }] };
    expect(entitiesIn(cfg)).toEqual(["sensor.a", "light.b", "switch.c"]);
  });
  it("swaps entities everywhere without chaining", () => {
    const cfg = { a: "{{ light.x }} light.y light.x_2", b: ["light.y"] };
    expect(replaceEntities(cfg, { "light.x": "light.y", "light.y": "light.z" })).toEqual({ a: "{{ light.y }} light.z light.x_2", b: ["light.z"] });
  });
  it("suggests by device class and name", () => {
    const room = BUILTIN_TEMPLATES.find((t) => t.id === "room")!;
    const m = suggestEntities(room.slots, hass);
    expect(m["sensor.room_temperature"]).toBe("sensor.lounge_temp");
    expect(m["sensor.room_humidity"]).toBe("sensor.lounge_hum");
    expect(m["light.room"]).toMatch(/^light\./);
  });
  it("builds a config with files and entities", () => {
    const room = BUILTIN_TEMPLATES.find((t) => t.id === "room")!;
    const cfg = designConfig(room, { "light.room": "light.kitchen" }, { room: "/api/image/serve/1/original" });
    expect(cfg.type).toBe("custom:layer-card");
    expect(cfg.layers[0].picture?.url).toBe("/api/image/serve/1/original");
    expect(cfg.layers[1].picture?.url).toBe("");
    expect(cfg.layers[1].picture?.fade_with).toBe("light.kitchen");
  });
  it("reads plain configs as designs", () => {
    const d = parseDesign(JSON.stringify({ type: "custom:layer-card", layers: [{ entity: "light.kitchen" }] }), hass);
    expect(d.slots).toEqual([{ id: "light.kitchen", domain: "light", label: "Kitchen light" }]);
    expect(() => parseDesign("nope")).toThrow();
  });
  it("renames clashing folder ids", () => {
    const out = renameIds([{ id: "f", folder: {} }, { parent: "f" }], new Set(["f"]));
    expect(out).toEqual([{ id: "f-2", folder: {} }, { parent: "f-2" }]);
  });
});

import { streamPage } from "../src/video";
describe("stream pages", () => {
  it("adds http to bare addresses and refuses Home Assistant's own pages", () => {
    expect(streamPage("192.168.10.124:1984/stream.html?src=front")).toBe("http://192.168.10.124:1984/stream.html?src=front");
    expect(streamPage("go2rtc:1984/stream.html")).toBe("http://go2rtc:1984/stream.html");
    expect(streamPage("https://cam.example.com/x")).toBe("https://cam.example.com/x");
    expect(streamPage("/lovelace/0")).toBeUndefined();
  });
});
