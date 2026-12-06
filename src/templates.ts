import type { DesignFile } from "./design";
import { isDesignFile } from "./design";

/**
 * Starter designs. The gallery shows these straight away and also reads templates/index.json from the
 * repository (through jsDelivr), so new designs appear without updating the card.
 */
export const TEMPLATE_INDEX = "https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/index.json";

const pill = (bg = "rgba(255,255,255,0.16)") => ({
  shape: { type: "rectangle" as const, fill: bg, radius: 999 },
  effects: [{ type: "backdrop_blur" as const, amount: 10 }],
});
const label = (content: string, size = 14, weight: number | string = 500, align: "left" | "center" | "right" = "center") => ({
  text: { content, size, weight, align, valign: "middle" as const, color: "#ffffff", font: "Inter" },
  interactive: false,
});

export const BUILTIN_TEMPLATES: DesignFile[] = [
  {
    layer_card_design: 1,
    id: "room",
    name: "Room photo with status pills",
    description: "Your room photo, a light-on photo that fades in with the light, and tappable status pills.",
    config: {
      design: { preset: "custom", width: 480, height: 300 },
      background_gradient: { type: "linear", angle: 160, colors: ["#3a3f4b", "#16181d"] },
      layers: [
        { name: "Room photo", picture: { url: "lc-asset:room", fit: "cover" }, x: 0, y: 0, width: 100, height: 100, interactive: false },
        { name: "Light on", picture: { url: "lc-asset:room_on", fit: "cover", fade_with: "light.room" }, x: 0, y: 0, width: 100, height: 100, interactive: false },
        { name: "Shade", shape: { type: "rectangle", gradient: { type: "linear", angle: 180, colors: ["#00000000", "#000000b0"] } }, x: 0, y: 45, width: 100, height: 55, interactive: false },
        { name: "Room name", ...label("Living room", 26, 700, "left"), x: 5, y: 62, width: 60, height: 14 },
        { name: "Light pill", ...pill(), x: 5, y: 80, width: 27, height: 12, tap_action: { action: "toggle", entity: "light.room" } },
        { name: "Light pill on", shape: { type: "rectangle", fill: "#ffc107d9", radius: 999 }, x: 5, y: 80, width: 27, height: 12, interactive: false, transition: 300,
          visibility: [{ condition: "state", entity: "light.room", state: "on" }] },
        { name: "Light text", ...label("💡 {{ light.room }}", 14, 600), x: 5, y: 80, width: 27, height: 12 },
        { name: "Temp pill", ...pill(), x: 35, y: 80, width: 27, height: 12, tap_action: { action: "more-info", entity: "sensor.room_temperature" } },
        { name: "Temp text", ...label("🌡 {{ sensor.room_temperature | round(1) | unit }}", 14, 600), x: 35, y: 80, width: 27, height: 12 },
        { name: "Humidity pill", ...pill(), x: 65, y: 80, width: 30, height: 12, tap_action: { action: "more-info", entity: "sensor.room_humidity" } },
        { name: "Humidity text", ...label("💧 {{ sensor.room_humidity | round(0) | unit }}", 14, 600), x: 65, y: 80, width: 30, height: 12 },
      ],
    },
    slots: [
      { id: "light.room", domain: "light", label: "Room light" },
      { id: "sensor.room_temperature", domain: "sensor", label: "Room temperature", device_class: "temperature" },
      { id: "sensor.room_humidity", domain: "sensor", label: "Room humidity", device_class: "humidity" },
    ],
    assets: {
      room: { prompt: "Photo of the room (light off)" },
      room_on: { prompt: "Same photo with the light on (optional)" },
    },
  },
  {
    layer_card_design: 1,
    id: "music",
    name: "Music player",
    description: "Blurred album art behind the cover, title, artist, controls and a volume slider.",
    config: {
      design: { preset: "custom", width: 480, height: 240 },
      background_gradient: { type: "linear", angle: 180, colors: ["#222", "#111"] },
      layers: [
        { name: "Blurred art", picture: { url: "{{ media_player.music.entity_picture }}", fit: "cover" }, x: -10, y: -20, width: 120, height: 140, interactive: false,
          effects: [{ type: "blur", amount: 28 }, { type: "brightness", amount: 60 }] },
        { name: "Cover", picture: { url: "{{ media_player.music.entity_picture }}", fit: "cover" }, x: 4, y: 10, width: 33, height: 66, radius: 14,
          effects: [{ type: "drop_shadow", color: "rgba(0,0,0,0.6)", x: 0, y: 8, blur: 24, opacity: 1 }], tap_action: { action: "more-info", entity: "media_player.music" } },
        { name: "Title", ...label("{{ media_player.music.media_title | default('Nothing playing') }}", 22, 700, "left"), x: 41, y: 10, width: 56, height: 16 },
        { name: "Artist", ...label("{{ media_player.music.media_artist }}", 15, 400, "left"), x: 41, y: 27, width: 56, height: 12, opacity: 0.8 },
        { name: "Previous", ...label("⏮", 26), interactive: true, x: 41, y: 44, width: 14, height: 20,
          tap_action: { action: "perform-action", perform_action: "media_player.media_previous_track", target: { entity_id: "media_player.music" } } },
        { name: "Play / pause", ...label("⏯", 34), interactive: true, x: 56, y: 42, width: 16, height: 24,
          tap_action: { action: "perform-action", perform_action: "media_player.media_play_pause", target: { entity_id: "media_player.music" } } },
        { name: "Next", ...label("⏭", 26), interactive: true, x: 73, y: 44, width: 14, height: 20,
          tap_action: { action: "perform-action", perform_action: "media_player.media_next_track", target: { entity_id: "media_player.music" } } },
        { name: "Volume", control: { type: "slider", entity: "media_player.music", color: "#ffffff", track: "rgba(255,255,255,0.25)", thickness: 6 }, x: 41, y: 72, width: 54, height: "12%" },
      ],
    },
    slots: [{ id: "media_player.music", domain: "media_player", label: "Music player" }],
    assets: {},
  },
  {
    layer_card_design: 1,
    id: "weather",
    name: "Weather",
    description: "Big temperature, the condition with a floating icon, humidity and wind.",
    config: {
      design: { preset: "custom", width: 480, height: 240 },
      background_gradient: { type: "linear", angle: 160, colors: ["#4a90e2", "#1c3d6e"] },
      layers: [
        { name: "Sun", ...label("☀️", 80), x: 62, y: 8, width: 32, height: 50, animation: { type: "float", duration: 5 },
          visibility: [{ condition: "state", entity: "weather.home", state: ["sunny", "clear-night", "exceptional"] }] },
        { name: "Cloud", ...label("⛅", 80), x: 62, y: 8, width: 32, height: 50, animation: { type: "float", duration: 6 },
          visibility: [{ condition: "state", entity: "weather.home", state: ["cloudy", "partlycloudy", "fog", "windy", "windy-variant"] }] },
        { name: "Rain", ...label("🌧", 80), x: 62, y: 8, width: 32, height: 50, animation: { type: "float", duration: 4 },
          visibility: [{ condition: "state", entity: "weather.home", state: ["rainy", "pouring", "lightning", "lightning-rainy", "hail", "snowy", "snowy-rainy"] }] },
        { name: "Temperature", ...label("{{ weather.home.temperature | round(0) }}°", 72, 700, "left"), x: 6, y: 8, width: 55, height: 45 },
        { name: "Condition", ...label("{{ weather.home | title }}", 20, 500, "left"), x: 6, y: 54, width: 60, height: 14 },
        { name: "Humidity", ...label("💧 {{ weather.home.humidity }}%", 15, 500, "left"), x: 6, y: 76, width: 30, height: 12, opacity: 0.85 },
        { name: "Wind", ...label("💨 {{ weather.home.wind_speed | round(0) }} {{ weather.home.wind_speed_unit }}", 15, 500, "left"), x: 38, y: 76, width: 40, height: 12, opacity: 0.85 },
        { name: "Tap area", shape: { type: "rectangle", fill: "transparent" }, x: 0, y: 0, width: 100, height: 100, tap_action: { action: "more-info", entity: "weather.home" } },
      ],
    },
    slots: [{ id: "weather.home", domain: "weather", label: "Weather" }],
    assets: {},
  },
  {
    layer_card_design: 1,
    id: "blinds",
    name: "Blinds panel",
    description: "Three blinds with vertical sliders you drag to set the position.",
    config: {
      design: { preset: "custom", width: 480, height: 300 },
      background_gradient: { type: "linear", angle: 180, colors: ["#2b2f36", "#1a1c20"] },
      layers: [
        { name: "Title", ...label("Blinds", 22, 700, "left"), x: 6, y: 4, width: 60, height: 12 },
        ...([1, 2, 3] as const).flatMap((n) => {
          const x = 8 + (n - 1) * 30;
          const id = `cover.blind_${n}`;
          return [
            { name: `Blind ${n} panel`, ...pill("rgba(255,255,255,0.07)"), shape: { type: "rectangle" as const, fill: "rgba(255,255,255,0.07)", radius: 18 }, x: x - 3, y: 19, width: 26, height: 76,
              tap_action: { action: "more-info" as const, entity: id } },
            { name: `Blind ${n}`, control: { type: "slider" as const, entity: id, vertical: true, color: "#90caf9", thickness: 40, label: true }, x: x + 4, y: 23, width: 12, height: 52 },
            { name: `Blind ${n} name`, ...label(`{{ ${id}.friendly_name }}`, 12, 500), x: x - 3, y: 78, width: 26, height: 8 },
            { name: `Blind ${n} state`, ...label(`{{ ${id}.current_position | default('–') }}%`, 12, 400), x: x - 3, y: 86, width: 26, height: 7, opacity: 0.7 },
          ];
        }),
      ],
    },
    slots: [1, 2, 3].map((n) => ({ id: `cover.blind_${n}`, domain: "cover", label: `Blind ${n}`, optional: n > 1 })),
    assets: {},
  },
  {
    layer_card_design: 1,
    id: "security",
    name: "Cameras and security",
    description: "Two live cameras, the front door lock and the alarm, with a ring when motion is seen.",
    config: {
      design: { preset: "custom", width: 480, height: 320 },
      background_gradient: { type: "linear", angle: 180, colors: ["#1b1e22", "#0d0f11"] },
      layers: [
        { name: "Front camera", video: { source: "camera", entity: "camera.front", fit: "cover" }, x: 2, y: 3, width: 47, height: 62, radius: 12,
          tap_action: { action: "more-info", entity: "camera.front" } },
        { name: "Back camera", video: { source: "camera", entity: "camera.back", fit: "cover" }, x: 51, y: 3, width: 47, height: 62, radius: 12,
          tap_action: { action: "more-info", entity: "camera.back" } },
        { name: "Motion ring", shape: { type: "rectangle", fill: "transparent", stroke: "#ff5252", stroke_width: 4, radius: 12 }, x: 2, y: 3, width: 47, height: 62, interactive: false,
          animation: { type: "pulse", duration: 1, when: [{ condition: "state", entity: "binary_sensor.front_motion", state: "on" }] },
          visibility: [{ condition: "state", entity: "binary_sensor.front_motion", state: "on" }] },
        { name: "Front label", ...label("Front", 13, 600, "left"), x: 4, y: 5, width: 20, height: 9 },
        { name: "Back label", ...label("Back", 13, 600, "left"), x: 53, y: 5, width: 20, height: 9 },
        { name: "Lock pill", ...pill(), x: 2, y: 71, width: 47, height: 24, tap_action: { action: "more-info", entity: "lock.front_door" },
          overrides: [{ conditions: [{ condition: "state", entity: "lock.front_door", state: "unlocked" }], set: { background: "#ff525240" } }] },
        { name: "Lock text", ...label("🔒 Front door: {{ lock.front_door }}", 15, 600), x: 2, y: 71, width: 47, height: 24 },
        { name: "Alarm pill", ...pill(), x: 51, y: 71, width: 47, height: 24, tap_action: { action: "more-info", entity: "alarm_control_panel.home" } },
        { name: "Alarm text", ...label("🛡 Alarm: {{ alarm_control_panel.home }}", 15, 600), x: 51, y: 71, width: 47, height: 24 },
      ],
    },
    slots: [
      { id: "camera.front", domain: "camera", label: "Front camera" },
      { id: "camera.back", domain: "camera", label: "Back camera", optional: true },
      { id: "binary_sensor.front_motion", domain: "binary_sensor", label: "Front motion", device_class: "motion", optional: true },
      { id: "lock.front_door", domain: "lock", label: "Front door lock", optional: true },
      { id: "alarm_control_panel.home", domain: "alarm_control_panel", label: "Alarm", optional: true },
    ],
    assets: {},
  },
] as DesignFile[];

let remote: Promise<DesignFile[]> | undefined;

/** Starter designs from the repository, fetched once a session; empty when offline. */
export function remoteTemplates(): Promise<DesignFile[]> {
  remote ??= (async () => {
    try {
      const base = TEMPLATE_INDEX.replace(/index\.json$/, "");
      const idx = (await (await fetch(TEMPLATE_INDEX)).json()) as { templates?: string[] };
      const files = await Promise.all(
        (idx.templates ?? []).map((f) => fetch(base + f).then((r) => r.json()).catch(() => undefined)),
      );
      return files.filter(isDesignFile).map((f) => ({ ...f, slots: f.slots ?? [], assets: f.assets ?? {} }));
    } catch {
      return [];
    }
  })();
  return remote;
}

/** Built-in designs, with newer copies (same id) and new ones from the repository. */
export function mergeTemplates(remoteList: DesignFile[]): DesignFile[] {
  const byId = new Map(BUILTIN_TEMPLATES.map((t) => [t.id ?? t.name, t]));
  for (const t of remoteList) byId.set(t.id ?? t.name, t);
  return [...byId.values()];
}
