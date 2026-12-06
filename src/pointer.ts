/**
 * Makes controls work on rotated, slanted or perspective layers.
 *
 * Sliders and similar controls in Home Assistant work out the value from the pointer position and the element's
 * getBoundingClientRect(), which ignore CSS transforms: on a rotated layer the slider still has to be dragged in its
 * original direction. While a pointer interaction runs inside a transformed layer, this maps the pointer position
 * back into the layer's untransformed frame, and makes getBoundingClientRect() inside that layer answer as if the
 * layer were not transformed. Both use the same frame, so controls behave as they would unrotated.
 */

/** Layers that carry a transform have this class (set by the card). */
const TF_CLASS = "tf";

interface Active {
  chain: HTMLElement[]; // transformed layers, outermost first
  inverse: DOMMatrix; // screen point -> untransformed screen point
  pointerId: number;
}

let active: Active | undefined;
let installed = false;
let inside = 0;

const nativeRect = Element.prototype.getBoundingClientRect;
const nativeRects = Element.prototype.getClientRects;

/** Runs fn with the chain's transforms switched off (synchronously: nothing is painted in between). */
function untransformed<T>(chain: HTMLElement[], fn: () => T): T {
  const saved = chain.map((el) => el.style.getPropertyValue("transform"));
  const prio = chain.map((el) => el.style.getPropertyPriority("transform"));
  inside++;
  try {
    for (const el of chain) el.style.setProperty("transform", "none", "important");
    return fn();
  } finally {
    chain.forEach((el, k) => {
      if (saved[k]) el.style.setProperty("transform", saved[k], prio[k]);
      else el.style.removeProperty("transform");
    });
    inside--;
  }
}

/** The screen-space matrix of one layer's transform, around its transform origin, with the rest untransformed. */
function screenMatrix(el: HTMLElement, chain: HTMLElement[]): DOMMatrix {
  const cs = getComputedStyle(el);
  const t = cs.transform;
  if (!t || t === "none") return new DOMMatrix();
  const m = new DOMMatrix(t);
  const r = untransformed(chain, () => nativeRect.call(el));
  const s = el.offsetWidth ? r.width / el.offsetWidth : 1;
  const [ox, oy] = cs.transformOrigin.split(" ").map((v) => parseFloat(v) || 0);
  const x = r.left + ox * s;
  const y = r.top + oy * s;
  return new DOMMatrix().translate(x, y).scale(s).multiply(m).scale(1 / s).translate(-x, -y);
}

function transformedChain(path: EventTarget[]): HTMLElement[] {
  const chain: HTMLElement[] = [];
  for (const t of path) {
    if (t instanceof HTMLElement && t.classList.contains(TF_CLASS)) chain.unshift(t);
  }
  return chain;
}

function map(e: Event, x: number, y: number): void {
  if (!active) return;
  const p = active.inverse.transformPoint(new DOMPoint(x, y));
  const nx = p.x / (p.w || 1);
  const ny = p.y / (p.w || 1);
  const dx = nx - x;
  const dy = ny - y;
  const me = e as MouseEvent;
  for (const [k, v] of [["clientX", nx], ["clientY", ny], ["x", nx], ["y", ny], ["pageX", me.pageX + dx], ["pageY", me.pageY + dy]] as const)
    Object.defineProperty(e, k, { value: v, configurable: true });
}

function onDown(e: PointerEvent): void {
  active = undefined;
  if (e.button > 0) return;
  const path = e.composedPath();
  // The editor's own handles and the tap catcher work in screen space.
  if (path.some((t) => t instanceof HTMLElement && (t.tagName === "LAYER-CARD-OVERLAY" || t.classList?.contains("tap")))) return;
  const chain = transformedChain(path);
  if (!chain.length) return;
  let m = new DOMMatrix();
  for (const el of chain) m = m.multiply(screenMatrix(el, chain));
  if (m.isIdentity) return;
  active = { chain, inverse: m.inverse(), pointerId: e.pointerId };
  map(e, e.clientX, e.clientY);
}

function onMove(e: PointerEvent | MouseEvent): void {
  if (!active) return;
  if ("pointerId" in e && e.pointerId !== active.pointerId) return;
  map(e, e.clientX, e.clientY);
}

function onUp(e: PointerEvent | MouseEvent): void {
  if (!active) return;
  if ("pointerId" in e && e.pointerId !== active.pointerId) return;
  map(e, e.clientX, e.clientY);
  const a = active;
  // Keep the frame for the click that follows, then let go.
  setTimeout(() => {
    if (active === a) active = undefined;
  }, 0);
}

function within(el: Element, chain: HTMLElement[]): boolean {
  let n: Node | null = el;
  while (n) {
    if (chain.includes(n as HTMLElement)) return true;
    n = (n as Element).assignedSlot ?? n.parentNode ?? (n as ShadowRoot).host ?? null;
  }
  return false;
}

/** Installs the window listeners and the getBoundingClientRect wrapper once. */
export function installTransformedPointer(): void {
  if (installed || typeof window === "undefined") return;
  installed = true;
  const opts = { capture: true, passive: true } as const;
  window.addEventListener("pointerdown", onDown, opts);
  window.addEventListener("pointermove", onMove, opts);
  window.addEventListener("pointerup", onUp, opts);
  window.addEventListener("pointercancel", onUp, opts);
  for (const t of ["mousedown", "mousemove", "mouseup", "click"]) window.addEventListener(t, onMove as EventListener, opts);
  Element.prototype.getBoundingClientRect = function (this: Element): DOMRect {
    const a = active;
    if (!a || inside || !within(this, a.chain)) return nativeRect.call(this);
    return untransformed(a.chain, () => nativeRect.call(this));
  };
  Element.prototype.getClientRects = function (this: Element): DOMRectList {
    const a = active;
    if (!a || inside || !within(this, a.chain)) return nativeRects.call(this);
    return untransformed(a.chain, () => nativeRects.call(this));
  };
}
