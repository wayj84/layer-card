import { html, type TemplateResult } from "lit";
import type { Hass } from "./types";

/**
 * Home Assistant's own pickers (entity, icon, action…), through its `ha-selector` element, so the editor
 * looks and works like the rest of Home Assistant. `ha-selector` has no public API: Home Assistant defines it
 * when one of its own card editors loads, so `loadHaSelector` loads the tile card's editor. Until it is
 * defined (or on a Home Assistant that has none), the editor shows its own field instead.
 */

let loading: Promise<boolean> | undefined;

export function haSelectorReady(): boolean {
  return !!customElements.get("ha-selector");
}

/** Defines `ha-selector` if it isn't yet. Resolves true once it is. */
export function loadHaSelector(): Promise<boolean> {
  if (haSelectorReady()) return Promise.resolve(true);
  loading ??= (async () => {
    try {
      const w = window as unknown as { loadCardHelpers?: () => Promise<{ createCardElement(c: unknown): HTMLElement }> };
      if (w.loadCardHelpers) {
        const helpers = await w.loadCardHelpers();
        helpers.createCardElement({ type: "tile", entity: "sun.sun" });
        await Promise.race([customElements.whenDefined("hui-tile-card"), new Promise((r) => setTimeout(r, 3000))]);
        const ctor = customElements.get("hui-tile-card") as unknown as { getConfigElement?: () => Promise<unknown> } | undefined;
        await ctor?.getConfigElement?.();
      }
      await Promise.race([customElements.whenDefined("ha-selector"), new Promise((r) => setTimeout(r, 5000))]);
    } catch {
      /* our own fields stay */
    }
    return haSelectorReady();
  })();
  return loading;
}

export interface SelectorOpts {
  label?: string;
  helper?: string;
  placeholder?: string;
  required?: boolean;
  /** Our own field, shown while Home Assistant's isn't available. */
  fallback: () => TemplateResult;
}

/** Renders Home Assistant's picker for `selector`, or the fallback. `set` gets the picked value. */
export function haSelector(
  hass: Hass | undefined,
  selector: Record<string, unknown>,
  value: unknown,
  set: (v: unknown) => void,
  o: SelectorOpts,
): TemplateResult {
  if (!hass || !haSelectorReady()) return o.fallback();
  return html`<ha-selector
    class="ha-sel"
    .hass=${hass}
    .selector=${selector}
    .value=${value}
    .label=${o.label}
    .helper=${o.helper}
    .placeholder=${o.placeholder}
    .required=${!!o.required}
    @value-changed=${(e: CustomEvent<{ value: unknown }>) => {
      e.stopPropagation();
      set(e.detail?.value);
    }}
    @config-changed=${(e: Event) => e.stopPropagation()}
  ></ha-selector>`;
}

/** An entity picker limited to some domains. */
export function entitySelector(domains?: string[], multiple = false, include?: string[]): Record<string, unknown> {
  return {
    entity: {
      ...(domains?.length ? { filter: [{ domain: domains }] } : {}),
      ...(multiple ? { multiple: true } : {}),
      ...(include ? { include_entities: include } : {}),
    },
  };
}
