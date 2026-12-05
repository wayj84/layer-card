import { bus } from "./bus";
import type { Hass } from "./types";

/**
 * The big editing view: a full-window dialog holding a second, large copy of the card being edited.
 * It edits through the same bus as Home Assistant's small preview, so both stay in step.
 */

let dialog: HTMLDialogElement | undefined;
let card: (HTMLElement & { hass?: Hass; setConfig(c: unknown): void; expanded?: boolean; preview?: boolean }) | undefined;

const STYLE = `
.lc-expand {
  width: 96vw; height: 94vh; max-width: none; max-height: none;
  padding: 0; border: none; border-radius: 16px;
  background: var(--primary-background-color, #f5f5f5);
  color: var(--primary-text-color, #212121);
  box-shadow: 0 12px 48px rgba(0,0,0,.45);
  font-family: var(--ha-font-family-body, Roboto, sans-serif);
}
.lc-expand::backdrop { background: rgba(0,0,0,.55); }
.lc-expand .lc-x-wrap { display: flex; flex-direction: column; height: 100%; }
.lc-expand header {
  display: flex; align-items: center; gap: 12px; padding: 10px 16px;
  border-bottom: 1px solid var(--divider-color, rgba(0,0,0,.12));
  background: var(--card-background-color, #fff);
}
.lc-expand header h2 { margin: 0; font-size: 16px; font-weight: 500; flex: 1; }
.lc-expand header .hint { font-size: 12px; color: var(--secondary-text-color, #666); }
.lc-expand header button {
  font: inherit; font-size: 14px; padding: 6px 14px; border-radius: 8px; cursor: pointer;
  border: 1px solid var(--divider-color, rgba(0,0,0,.2));
  background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff);
}
.lc-expand .lc-x-body { flex: 1; min-height: 0; padding: 24px; box-sizing: border-box; overflow: hidden; }
.lc-expand .lc-x-body > layer-card { display: block; width: 100%; height: 100%; }
`;

export function isExpandedOpen(): boolean {
  return !!dialog?.open;
}

export function setExpandedHass(hass: Hass | undefined): void {
  if (card && hass) card.hass = hass;
}

export function closeExpanded(): void {
  dialog?.close();
}

export function openExpanded(hass: Hass | undefined): void {
  const b = bus();
  if (!b.configJson || dialog?.open) return;
  if (!document.getElementById("lc-expand-style")) {
    const st = document.createElement("style");
    st.id = "lc-expand-style";
    st.textContent = STYLE;
    document.head.appendChild(st);
  }
  dialog = document.createElement("dialog");
  dialog.className = "lc-expand";
  dialog.innerHTML = `<div class="lc-x-wrap">
    <header>
      <h2>Layer Card: big editing view</h2>
      <span class="hint">Drag, resize and rotate layers here. Changes go straight to the editor.</span>
      <button type="button" class="lc-x-close">Done</button>
    </header>
    <div class="lc-x-body"></div>
  </div>`;
  card = document.createElement("layer-card") as typeof card;
  card!.expanded = true;
  card!.preview = true;
  card!.setConfig(JSON.parse(b.configJson));
  if (hass) card!.hass = hass;
  dialog.querySelector(".lc-x-body")!.appendChild(card!);
  dialog.querySelector(".lc-x-close")!.addEventListener("click", () => dialog?.close());
  dialog.addEventListener("close", () => {
    const d = dialog;
    dialog = undefined;
    card = undefined;
    d?.remove();
    b.dispatchEvent(new CustomEvent("state"));
  });
  document.body.appendChild(dialog);
  dialog.showModal();
}
