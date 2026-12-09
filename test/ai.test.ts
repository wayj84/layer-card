import { describe, expect, it } from "vitest";
import { aiEntities, aiPrompt, cleanAiDesign, extractJson } from "../src/ai";

const st = (id: string, state = "on", a: Record<string, unknown> = {}) => ({ entity_id: id, state, attributes: { friendly_name: id, ...a } });
const hass = {
  states: { "light.lamp": st("light.lamp"), "sensor.temp": st("sensor.temp", "21", { unit_of_measurement: "°C" }), "update.x": st("update.x") },
  areas: { lr: { area_id: "lr", name: "Living" } },
  entities: { "light.lamp": { area_id: "lr" } },
} as never;

describe("AI builder", () => {
  it("lists useful entities and filters by room", () => {
    expect(aiEntities(hass).map((e) => e.id)).toEqual(["light.lamp", "sensor.temp"]);
    expect(aiEntities(hass, "lr").map((e) => e.id)).toEqual(["light.lamp"]);
  });
  it("puts the canvas and entities in the prompt", () => {
    const p = aiPrompt("cosy", aiEntities(hass), { width: 800, height: 600 });
    expect(p).toContain("800 x 600");
    expect(p).toContain("sensor.temp | sensor.temp | 21 °C");
    expect(p).toContain("Request: cosy");
  });
  it("reads JSON inside prose and code fences", () => {
    expect(extractJson('Sure!\n```json\n{"a":1}\n```')).toEqual({ a: 1 });
    expect(extractJson('here {"a":2} done')).toEqual({ a: 2 });
    expect(() => extractJson("no idea")).toThrow();
  });
  it("cleans the design: known keys, clamped positions, real entities only", () => {
    const r = cleanAiDesign(
      {
        name: "Test",
        background: "#123",
        layers: [
          { name: "Panel", x: 2, y: 3, width: 50, height: 40, shape: { type: "rectangle", fill: "#222" }, evil: "<script>" },
          { name: "Lamp", x: "10", y: 200, width: 20, height: 10, control: { type: "toggle", entity: "light.lamp" } },
          { name: "Ghost", x: 0, y: 0, width: 10, height: 10, control: { type: "toggle", entity: "light.nope" } },
          { name: "Temp", x: 0, y: 0, width: 10, height: 10, text: { content: "{{ sensor.temp | unit }} {{ sensor.nope }}" } },
        ],
      },
      hass,
    );
    expect(r.name).toBe("Test");
    expect(r.config.background).toBe("#123");
    expect(r.config.layers.map((l) => l.name)).toEqual(["Panel", "Lamp", "Temp"]);
    expect((r.config.layers[0] as Record<string, unknown>).evil).toBeUndefined();
    expect(r.config.layers[1].x).toBe(10);
    expect(r.config.layers[1].y).toBe(100);
    expect(r.config.layers[2].text?.content).toBe("{{ sensor.temp | unit }} ");
    expect(r.notes.length).toBe(2);
  });
  it("refuses an empty design", () => {
    expect(() => cleanAiDesign({ layers: [] }, hass)).toThrow();
  });
});
