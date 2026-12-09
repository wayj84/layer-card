// Browser tests: the built card (dist/layer-card.js) in Chromium with a stand-in Home Assistant.
// Run with `npm run e2e` after `npm run build`.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
let server, browser, base;

before(async () => {
  server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://x").pathname;
    const file = url === "/" ? path.join(here, "fixture.html") : path.join(root, "dist", path.basename(url));
    if (!fs.existsSync(file)) return res.writeHead(404).end();
    res.setHeader("content-type", file.endsWith(".js") ? "text/javascript" : "text/html");
    res.end(fs.readFileSync(file));
  });
  await new Promise((r) => server.listen(0, r));
  base = `http://localhost:${server.address().port}/`;
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
});
after(async () => {
  await browser?.close();
  server?.close();
});

/** Opens the fixture with a card of `config` and entity `states`. */
async function mount(config, states, opts = {}) {
  const page = await browser.newPage(opts);
  await page.goto(base);
  await page.waitForFunction(() => customElements.get("layer-card"));
  await page.evaluate(
    ([config, states]) => {
      const el = document.createElement("layer-card");
      el.setConfig({ type: "custom:layer-card", ...config });
      el.hass = window.makeHass(Object.fromEntries(states.map(([id, s, a]) => [id, window.ent(id, s, a)])));
      document.getElementById("host").appendChild(el);
      window.card = el;
    },
    [config, states],
  );
  await page.waitForFunction(() => window.card.shadowRoot?.querySelector(".layer"));
  return page;
}

/** Changes an entity's state, as Home Assistant does: a new hass object. */
function setState(page, id, state, attributes = {}) {
  return page.evaluate(
    ([id, state, attributes]) => {
      const h = window.card.hass ?? window.card._hass;
      window.card.hass = { ...h, states: { ...h.states, [id]: window.ent(id, state, attributes) } };
    },
    [id, state, attributes],
  );
}

const shown = (page, i) =>
  page.evaluate((i) => {
    const el = window.card.shadowRoot.querySelector(`[data-layer="${i}"]`);
    return !!el && getComputedStyle(el).display !== "none" && getComputedStyle(el).visibility !== "hidden";
  }, i);

test("draws shapes, text with live values, and cards", async () => {
  const page = await mount(
    {
      aspect_ratio: "2:1",
      layers: [
        { name: "Bg", shape: { type: "rectangle", fill: "#123456" } },
        { name: "Temp", text: { content: "It is {{ sensor.t | round(1) | unit }}" }, x: 10, y: 10, width: 50, height: 20 },
        { name: "Child", card: { type: "stub", text: "hello" }, x: 50, y: 50, width: 40, height: 40 },
      ],
    },
    [["sensor.t", "21.456", { unit_of_measurement: "°C" }]],
  );
  const text = await page.evaluate(() => window.card.shadowRoot.querySelector('[data-layer="1"] .text').textContent.trim());
  assert.equal(text, "It is 21.5°C");
  await setState(page, "sensor.t", "19", { unit_of_measurement: "°C" });
  await page.waitForFunction(() => window.card.shadowRoot.querySelector('[data-layer="1"] .text').textContent.includes("19.0°C"));
  const child = await page.evaluate(() => window.card.shadowRoot.querySelector("stub-card")?.textContent);
  assert.equal(child, "hello");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("visibility conditions and overrides follow entities", async () => {
  const page = await mount(
    {
      layers: [
        { name: "Lamp", shape: { type: "ellipse", fill: "gold" }, visibility: [{ condition: "state", entity: "light.a", state: "on" }] },
        {
          name: "Dim",
          shape: { type: "rectangle", fill: "red" },
          overrides: [{ conditions: [{ condition: "state", entity: "light.a", state: "off" }], set: { opacity: 0.25 } }],
        },
      ],
    },
    [["light.a", "on"]],
  );
  assert.equal(await shown(page, 0), true);
  await setState(page, "light.a", "off");
  await page.waitForFunction(() => {
    const el = window.card.shadowRoot.querySelector('[data-layer="0"]');
    return !el || getComputedStyle(el).display === "none";
  });
  const op = await page.evaluate(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="1"]')).opacity);
  assert.equal(op, "0.25");
  await page.close();
});

test("sliders work from the keyboard and tell screen readers their value", async () => {
  const page = await mount(
    { layers: [{ name: "Dimmer", control: { type: "slider", entity: "light.a" }, x: 10, y: 40, width: 80, height: 20 }] },
    [["light.a", "on", { brightness: 128, friendly_name: "Lounge lamp" }]],
  );
  const slider = page.locator("layer-card").locator('[role="slider"]');
  assert.equal(await slider.getAttribute("aria-label"), "Lounge lamp");
  assert.equal(await slider.getAttribute("tabindex"), "0");
  await slider.focus();
  await page.keyboard.press("End");
  await page.waitForFunction(() => window.calls.length > 0, null, { timeout: 3000 });
  const last = await page.evaluate(() => window.calls.at(-1));
  assert.equal(last.domain, "light");
  assert.equal(last.service, "turn_on");
  await page.close();
});

test("toggles switch with Space", async () => {
  const page = await mount(
    { layers: [{ name: "Fan", control: { type: "toggle", entity: "switch.fan" }, x: 10, y: 10, width: 20, height: 10 }] },
    [["switch.fan", "off", { friendly_name: "Fan" }]],
  );
  const sw = page.locator("layer-card").locator('[role="switch"]');
  assert.equal(await sw.getAttribute("aria-checked"), "false");
  await sw.focus();
  await page.keyboard.press(" ");
  await page.waitForFunction(() => window.calls.length > 0, null, { timeout: 3000 });
  assert.match(JSON.stringify(await page.evaluate(() => window.calls)), /switch|homeassistant/);
  await page.close();
});

test("layers with tap actions can be reached with Tab and pressed with Enter", async () => {
  const page = await mount(
    { layers: [{ name: "Door", shape: { type: "rectangle", fill: "blue" }, tap_action: { action: "more-info" }, entity: "lock.door" }] },
    [["lock.door", "locked"]],
  );
  const btn = page.locator("layer-card").locator('.tap[role="button"]');
  assert.equal(await btn.getAttribute("aria-label"), "Door");
  await btn.focus();
  await page.keyboard.press("Enter");
  const a = await page.evaluate(() => window.actions);
  assert.equal(a.length, 1);
  assert.equal(a[0].action, "tap");
  assert.equal(a[0].config.tap_action.action, "more-info");
  await page.close();
});

test("loop animations stop for people who ask for less motion", async () => {
  const page = await mount(
    { layers: [{ name: "Fan", shape: { type: "ellipse", fill: "grey" }, animation: { type: "spin", duration: 2 } }] },
    [],
    { reducedMotion: "reduce" },
  );
  const dur = await page.evaluate(() => {
    const el = window.card.shadowRoot.querySelector('[data-layer="0"]');
    const all = [el, ...el.querySelectorAll("*")].map((e) => getComputedStyle(e)).filter((s) => s.animationName !== "none");
    return all.map((s) => s.animationDuration);
  });
  assert.ok(dur.length > 0, "the layer has an animation");
  for (const d of dur) assert.ok(parseFloat(d) < 0.01, `animation ${d} should be cut short`);
  await page.close();
});

test("the editor loads, shows its Edit button, and opens the workspace with the layers listed", async () => {
  const page = await mount(
    { layers: [{ name: "First", shape: { type: "rectangle", fill: "red" } }, { name: "Second", text: { content: "Hi" } }] },
    [["light.a", "on"]],
  );
  await page.evaluate(async () => {
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = window.card._hass ?? window.card.hass;
    ed.setConfig(JSON.parse(window.card.configJson));
    document.body.appendChild(ed);
    window.editor = ed;
  });
  const edit = page.locator("layer-card-editor").locator("button.edit-btn");
  await edit.waitFor();
  await edit.click();
  const ws = page.locator("dialog.lc-ws");
  await ws.waitFor();
  // The layers panel lists every layer, top first.
  await ws.locator("layer-card-editor").getByText("First", { exact: true }).first().waitFor();
  await ws.locator("layer-card-editor").getByText("Second", { exact: true }).first().waitFor();
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("the editor uses Home Assistant's own pickers when they are loaded", async () => {
  const page = await mount(
    { layers: [{ name: "Dimmer", control: { type: "slider", entity: "light.a" }, x: 10, y: 40, width: 80, height: 20 }] },
    [["light.a", "on", { brightness: 128 }], ["light.b", "off"]],
  );
  // A stand-in for Home Assistant's ha-selector: it records what it was asked to pick.
  await page.evaluate(() => {
    customElements.define(
      "ha-selector",
      class extends HTMLElement {
        set selector(v) {
          this._s = v;
          this.dataset.kind = Object.keys(v ?? {})[0] ?? "";
        }
        get selector() {
          return this._s;
        }
      },
    );
  });
  await page.evaluate(async () => {
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = window.card._hass ?? window.card.hass;
    ed.setConfig(JSON.parse(window.card.configJson));
    document.body.appendChild(ed);
  });
  await page.locator("layer-card-editor").locator("button.edit-btn").click();
  const ws = page.locator("dialog.lc-ws layer-card-editor");
  await ws.getByText("Dimmer", { exact: true }).first().click();
  await ws.getByText("Control", { exact: true }).first().click();
  const ent = ws.locator('ha-selector[data-kind="entity"]').first();
  await ent.waitFor({ state: "attached" });
  assert.equal(await ent.evaluate((el) => el.value), "light.a");
  assert.ok((await ws.locator('ha-selector[data-kind="icon"]').count()) > 0, "icon picker");
  // Picking an entity changes the layer: the picker then shows the new entity.
  await ent.evaluate((el) => el.dispatchEvent(new CustomEvent("value-changed", { detail: { value: "light.b" }, bubbles: true, composed: true })));
  await page.waitForFunction(
    () => {
      const find = (root) => {
        for (const el of root.querySelectorAll("*")) {
          if (el.tagName === "HA-SELECTOR" && el.dataset.kind === "entity" && el.value === "light.b") return true;
          if (el.shadowRoot && find(el.shadowRoot)) return true;
        }
        return false;
      };
      return find(document);
    },
    null,
    { timeout: 3000 },
  );
  await page.close();
});

test("taps inside the card show, hide and toggle layers: a popup without helpers", async () => {
  const page = await mount(
    {
      layers: [
        { name: "Open", shape: { type: "rectangle", fill: "blue" }, width: 20, height: 20, tap_action: { action: "layer-card", toggle: "menu" } },
        { name: "Menu", id: "menu", folder: {}, hidden: true },
        { name: "Panel", parent: "menu", shape: { type: "rectangle", fill: "white" }, x: 30, y: 30, width: 40, height: 40 },
        { name: "Close", parent: "menu", shape: { type: "ellipse", fill: "red" }, x: 60, y: 30, width: 10, height: 10, tap_action: { action: "layer-card", hide: "menu" } },
        { name: "Toast", shape: { type: "rectangle", fill: "green" }, hidden: true, x: 0, y: 80, width: 100, height: 20 },
        { name: "Ping", shape: { type: "rectangle", fill: "grey" }, x: 80, y: 0, width: 20, height: 20, tap_action: { action: "layer-card", show: "Toast", reset_after: 1 } },
      ],
    },
    [],
  );
  const menuShown = () =>
    page.evaluate(() => {
      const el = window.card.shadowRoot.querySelector('[data-layer="1"]');
      return !!el && getComputedStyle(el).display !== "none";
    });
  assert.equal(await menuShown(), false);
  const press = (i) => page.locator("layer-card").locator(`[data-layer="${i}"] > .tap`).click();
  await press(0);
  await page.waitForFunction(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="1"]')).display !== "none");
  await press(3);
  await page.waitForFunction(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="1"]')).display === "none");
  // Nothing went to Home Assistant.
  assert.deepEqual(await page.evaluate(() => window.actions), []);
  // A layer shown for a while hides itself again.
  await press(5);
  await page.waitForFunction(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="4"]')).display !== "none");
  await page.waitForFunction(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="4"]')).display === "none", null, { timeout: 3000 });
  await page.close();
});

test("text shows how long ago and local numbers", async () => {
  const page = await mount(
    { layers: [{ name: "T", text: { content: "{{ sensor.p | number(0) }} W · {{ binary_sensor.d.last_changed | ago }}" } }] },
    [["sensor.p", "12345.6"], ["binary_sensor.d", "on"]],
  );
  await page.evaluate(() => {
    const h = window.card.hass ?? window.card._hass;
    const d = { ...h.states["binary_sensor.d"], last_changed: new Date(Date.now() - 3 * 3600_000).toISOString() };
    window.card.hass = { ...h, states: { ...h.states, "binary_sensor.d": d } };
  });
  await page.waitForFunction(() => window.card.shadowRoot.querySelector(".text")?.textContent.includes("3 hours ago"));
  const t = await page.evaluate(() => window.card.shadowRoot.querySelector(".text").textContent.trim());
  assert.equal(t, "12,346 W · 3 hours ago");
  await page.close();
});

test("the editor sets up show and hide actions for layers in this card", async () => {
  const page = await mount(
    {
      layers: [
        { name: "Open", shape: { type: "rectangle", fill: "blue" }, tap_action: { action: "layer-card", toggle: "menu" } },
        { name: "Menu", id: "menu", folder: {}, hidden: true },
      ],
    },
    [],
  );
  await page.evaluate(async () => {
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = window.card._hass ?? window.card.hass;
    ed.setConfig(JSON.parse(window.card.configJson));
    document.body.appendChild(ed);
  });
  await page.locator("layer-card-editor").locator("button.edit-btn").click();
  const ws = page.locator("dialog.lc-ws layer-card-editor");
  await ws.getByText("Open", { exact: true }).first().click();
  await ws.locator(".tabs button", { hasText: "Actions" }).first().click();
  const row = ws.locator(".local-action").first();
  await row.waitFor();
  const sel = row.locator("label", { hasText: "menu" }).locator("select");
  assert.equal(await sel.inputValue(), "toggle");
  await sel.selectOption("show");
  assert.equal(await row.locator("label", { hasText: "menu" }).locator("select").inputValue(), "show");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("map style: a drag moves the card and doesn't tap; a plain tap still does", async () => {
  const page = await mount(
    {
      movement: "map",
      map: { start: "center" },
      design: { width: 400, height: 300, pages: 2, pages_across: 2 },
      layers: [
        { name: "Bg", shape: { type: "rectangle", fill: "#333" }, x: 0, y: 0, width: 100, height: 100 },
        { name: "Go", shape: { type: "rectangle", fill: "red" }, x: 40, y: 40, width: 20, height: 20, tap_action: { action: "call-service", service: "light.toggle", target: { entity_id: "light.a" } } },
      ],
    },
    [["light.a", "on"]],
    { viewport: { width: 500, height: 700 } },
  );
  await page.evaluate(() => (document.getElementById("host").style.width = "400px"));
  await page.waitForFunction(() => window.card.shadowRoot.querySelector("ha-card.move-map"));
  const transform = () => page.evaluate(() => window.card.shadowRoot.querySelector(".scaler").style.transform);
  const t0 = await transform();
  const r = await page.evaluate(() => {
    const b = window.card.shadowRoot.querySelector('[data-layer="1"]').getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  });
  await page.mouse.move(r.x, r.y);
  await page.mouse.down();
  await page.mouse.move(r.x + 80, r.y + 60, { steps: 6 });
  await page.mouse.up();
  await page.waitForTimeout(300);
  assert.notEqual(await transform(), t0);
  assert.equal(await page.evaluate(() => window.actions.length), 0);
  const r2 = await page.evaluate(() => {
    const b = window.card.shadowRoot.querySelector('[data-layer="1"]').getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  });
  await page.mouse.click(r2.x, r2.y);
  await page.waitForFunction(() => window.actions.length > 0, null, { timeout: 3000 });
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("horizontal pages scroll sideways with page dots", async () => {
  const page = await mount(
    {
      movement: "horizontal",
      page_dots: "bottom",
      design: { width: 400, height: 300, pages_across: 3 },
      layers: [{ name: "A", shape: { type: "rectangle", fill: "red" }, x: 0, y: 0, width: 33, height: 100 }],
    },
    [],
  );
  await page.evaluate(() => (document.getElementById("host").style.width = "400px"));
  await page.waitForFunction(() => window.card.shadowRoot.querySelectorAll(".dots span").length === 3 && window.card.shadowRoot.querySelector(".hscroller").clientWidth === 400);
  await page.waitForTimeout(200);
  await page.evaluate(() => window.card.shadowRoot.querySelectorAll(".dots span")[2].click());
  await page.waitForFunction(() => window.card.shadowRoot.querySelector(".hscroller").scrollLeft > 700, null, { timeout: 3000 });
  await page.close();
});

test("Magic Move: a tap switches scene and the layers glide there, fading out what the scene hides", async () => {
  const page = await mount(
    {
      design: { width: 800, height: 400 },
      scenes: [{ id: "movie", name: "Movie" }],
      magic_move: { duration: 400 },
      layers: [
        { name: "Box", shape: { type: "rectangle", fill: "blue" }, x: 0, y: 0, width: 20, height: 20, scenes: { movie: { x: 70, y: 60 } } },
        { name: "Lamp", shape: { type: "ellipse", fill: "gold" }, x: 40, y: 40, width: 10, height: 10, scenes: { movie: { hidden: true } } },
        { name: "Go", shape: { type: "rectangle", fill: "grey" }, x: 90, y: 0, width: 10, height: 10, tap_action: { action: "layer-card", scene: "next" } },
      ],
    },
    [],
  );
  const left = () => page.evaluate(() => window.card.shadowRoot.querySelector('[data-layer="0"]').getBoundingClientRect().left - window.card.shadowRoot.querySelector(".canvas").getBoundingClientRect().left);
  const start = await left();
  await page.locator("layer-card").locator('[data-layer="2"] > .tap').click();
  await page.waitForTimeout(150);
  const mid = await left();
  // Part way there, and the hidden layer is still drawn, fading.
  assert.ok(mid > start + 5, `moving (${start} → ${mid})`);
  assert.equal(await shown(page, 1), true);
  await page.waitForTimeout(600);
  const end = await left();
  assert.ok(end > mid, `arrived (${mid} → ${end})`);
  assert.equal(await shown(page, 1), false);
  // And back again.
  await page.locator("layer-card").locator('[data-layer="2"] > .tap').click();
  await page.waitForFunction(() => getComputedStyle(window.card.shadowRoot.querySelector('[data-layer="1"]')).display !== "none");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});

test("on a phone the workspace has bottom tabs, pages and layer chips", async () => {
  const page = await mount(
    { layers: [{ name: "First", shape: { type: "rectangle", fill: "red" }, x: 10, y: 10, width: 50, height: 50 }] },
    [],
    { viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true },
  );
  await page.evaluate(async () => {
    const ed = await customElements.get("layer-card").getConfigElement();
    ed.hass = window.card._hass ?? window.card.hass;
    ed.setConfig(JSON.parse(window.card.configJson));
    document.body.appendChild(ed);
  });
  await page.locator("layer-card-editor").locator("button.edit-btn").click();
  const ws = page.locator("dialog.lc-ws");
  await ws.waitFor();
  assert.ok(await ws.evaluate((d) => d.classList.contains("phone")), "phone layout");
  await ws.locator('.p-tabs [data-p="layers"]').click();
  await page.waitForFunction(() => {
    const find = (r) => { for (const e of r.querySelectorAll("*")) { if (e.tagName === "DIALOG") return e; if (e.shadowRoot) { const x = find(e.shadowRoot); if (x) return x; } } };
    const d = find(document) ?? document.querySelector("dialog");
    return d.classList.contains("page-open") && d.querySelector("layer-card-editor").getAttribute("sheet") === "layers";
  });
  await ws.locator("layer-card-editor").getByText("First", { exact: true }).first().click();
  // Picking a layer closes the page and shows its quick controls.
  await ws.locator(".p-chips").waitFor();
  assert.ok(await ws.evaluate((d) => d.classList.contains("has-sel") && !d.classList.contains("page-open")), "layer chips");
  await ws.locator('.p-chips [data-chip="size"]').click();
  await ws.locator(".p-strip .vw").waitFor();
  assert.equal(await ws.locator(".p-strip .vw").textContent(), "50%");
  assert.deepEqual(await page.evaluate(() => window.errors), []);
  await page.close();
});
