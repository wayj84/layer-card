import { describe, expect, it, vi, afterEach } from "vitest";
import { parseExpr, renderTemplate, templateTimed } from "../src/template";

const hass = (over: Record<string, unknown> = {}) =>
  ({
    language: "en",
    states: {
      "sensor.power": { entity_id: "sensor.power", state: "1234.567", attributes: { unit_of_measurement: "W" } },
      "binary_sensor.door": {
        entity_id: "binary_sensor.door",
        state: "on",
        attributes: {},
        last_changed: new Date(Date.now() - 5 * 60_000).toISOString(),
      },
      "sensor.ts": { entity_id: "sensor.ts", state: "2026-03-04T05:06:00", attributes: {} },
    },
    ...over,
  }) as never;

afterEach(() => vi.useRealTimers());

describe("renderTemplate", () => {
  it("keeps the old filters working", () => {
    expect(renderTemplate("{{ sensor.power | round(1) | unit }}", hass())).toBe("1234.6 W");
    expect(renderTemplate("{{ sensor.missing | default('n/a') }}", hass())).toBe("n/a");
  });
  it("formats numbers the local way", () => {
    expect(renderTemplate("{{ sensor.power | number(0) }}", hass())).toBe("1,235");
    expect(renderTemplate("{{ sensor.power | number(1) }}", hass({ language: "de" }))).toBe("1.234,6");
  });
  it("does maths", () => {
    expect(renderTemplate("{{ sensor.power | divide(1000) | round(2) }}", hass())).toBe("1.23");
    expect(renderTemplate("{{ sensor.power | multiply(2) | subtract(0.134) | round(0) }}", hass())).toBe("2469");
  });
  it("shows how long ago something changed", () => {
    expect(renderTemplate("{{ binary_sensor.door.last_changed | ago }}", hass())).toBe("5 minutes ago");
  });
  it("formats dates and times", () => {
    expect(renderTemplate("{{ sensor.ts | date('long') }}", hass())).toBe("March 4, 2026");
    expect(renderTemplate("{{ sensor.ts | time }}", hass())).toMatch(/^5:06\s?AM$/);
  });
  it("maps and replaces values", () => {
    expect(renderTemplate("{{ binary_sensor.door | map('on', 'Open', 'off', 'Closed') }}", hass())).toBe("Open");
    expect(renderTemplate("{{ binary_sensor.door | map('off', 'Closed', 'Unknown') }}", hass())).toBe("Unknown");
    expect(renderTemplate("{{ sensor.ts | replace('T', ' at ') }}", hass())).toBe("2026-03-04 at 05:06:00");
  });
  it("shows the time with now", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 2, 14, 30));
    expect(renderTemplate("{{ now | time }}", hass())).toMatch(/^2:30\s?PM$/);
  });
  it("hands anything else to Home Assistant and shows its answer", () => {
    let cb: ((m: { result?: unknown }) => void) | undefined;
    const sent: unknown[] = [];
    const h = hass({
      connection: {
        subscribeMessage: (fn: typeof cb, msg: unknown) => {
          cb = fn;
          sent.push(msg);
          return Promise.resolve(() => undefined);
        },
      },
    });
    const tpl = "{% if is_state('binary_sensor.door', 'on') %}Open{% else %}Shut{% endif %}";
    expect(renderTemplate(tpl, h)).toBe("");
    expect(sent).toEqual([{ type: "render_template", template: tpl }]);
    cb!({ result: "Open" });
    expect(renderTemplate(tpl, h)).toBe("Open");
    expect(renderTemplate("Total {{ states('sensor.a') | float + 1 }}", h)).toBe("Total ");
    expect(sent[1]).toEqual({ type: "render_template", template: "{{ states('sensor.a') | float + 1 }}" });
  });
});

describe("helpers", () => {
  it("knows which text needs redrawing over time", () => {
    expect(templateTimed("{{ now | time }}")).toBe(true);
    expect(templateTimed("{{ binary_sensor.door.last_changed | ago }}")).toBe(true);
    expect(templateTimed("{{ sensor.power }}")).toBe(false);
  });
  it("parses filters with commas and pipes in quotes", () => {
    expect(parseExpr("sensor.x | map('a|b', 'c') | unit")?.filters).toEqual(["map('a|b', 'c')", "unit"]);
  });
});
