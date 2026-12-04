/**
 * popover.ts (popover.js) - optional companion of popover.css.
 *
 * Load it once, there is nothing to call and no class to add:
 *
 *   <link rel="stylesheet" href="popover.css" />
 *   <script type="module" src="popover.js"></script>
 *
 * It extends what the browser does natively with two things, both through event delegation
 * on document (so it works for elements added later, in any framework):
 *
 * 1. [popovertarget] on ANY element
 *    Natively popovertarget works only on <button> and <input>. With this script
 *    <span popovertarget="id">, <td popovertarget="id">, <a popovertarget="id"> ... behave the same:
 *    click toggles the popover (popovertargetaction="show" | "hide" | "toggle" is respected)
 *    and the popover is anchored to the clicked element, so the classes of popover.css work.
 *    Add tabindex="0" to such element and Enter / Space will work too.
 *
 * 2. [data-popover-hover] - show on hover, hide on leave
 *    <span popovertarget="id" data-popover-hover>      default delays: 300ms to show, 500ms to hide
 *    <span popovertarget="id" data-popover-hover="0:1000">        show:hide in milliseconds
 *    The popover stays open while the mouse is over the element or over the popover itself.
 *    Works on any element, <button> included. (Native alternative for <button> and <a>: interestfor)
 *
 * Everything else (light dismiss, Esc, close buttons inside the popover, top layer) is native.
 */

const SHOW_DELAY = 300;
const HIDE_DELAY = 500;

const HOVER = "[popovertarget][data-popover-hover]";

function popoverOf(invoker: Element): HTMLElement | null {
  const popover = document.getElementById(invoker.getAttribute("popovertarget") || "");
  return popover && popover.hasAttribute("popover") ? popover : null;
}

const isOpen = (popover: HTMLElement) => popover.matches(":popover-open");

function show(popover: HTMLElement, source: HTMLElement) {
  if (!isOpen(popover)) {
    // source: the element the popover is anchored to (implicit anchor) - the same thing the browser
    // does for <button popovertarget>
    popover.showPopover({ source });
  }
}

function hide(popover: HTMLElement) {
  if (isOpen(popover)) {
    popover.hidePopover();
  }
}

// ─── 1. [popovertarget] on any element ───────────────────────────────────────

/** invoker which is NOT handled by the browser itself and was not pressed inside of its own popover */
function customInvoker(target: EventTarget | null): { invoker: HTMLElement; popover: HTMLElement } | null {
  if (!(target instanceof Element)) return null;
  const invoker = target.closest<HTMLElement>("[popovertarget]");
  if (!invoker || invoker.matches("button, input")) return null;
  const popover = popoverOf(invoker);
  if (!popover || popover.contains(target)) return null;
  return { invoker, popover };
}

function act(invoker: HTMLElement, popover: HTMLElement, wasOpen: boolean) {
  const action = invoker.getAttribute("popovertargetaction") || "toggle";
  if (action === "show" || (action === "toggle" && !wasOpen)) {
    show(popover, invoker);
  } else {
    hide(popover);
  }
}

/**
 * State of the popover at the moment the invoker was pressed. Needed because for the browser our
 * invoker is "outside" of the popover: light dismiss closes popover="auto" on pointerup, BEFORE the
 * click event. Without it "toggle" would see a closed popover and open it again.
 */
let pressed: { invoker: HTMLElement; wasOpen: boolean } | null = null;

function onPointerDown(event: PointerEvent) {
  const found = customInvoker(event.target);
  pressed = found ? { invoker: found.invoker, wasOpen: isOpen(found.popover) } : null;
}

function onClick(event: MouseEvent) {
  const found = customInvoker(event.target);
  if (!found) return;
  const wasOpen = pressed?.invoker === found.invoker ? pressed.wasOpen : isOpen(found.popover);
  pressed = null;
  act(found.invoker, found.popover, wasOpen);
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key !== "Enter" && event.key !== " ") return;
  const found = customInvoker(event.target);
  // only when the invoker itself has focus. <a href> gets "click" from Enter on its own
  if (!found || found.invoker !== event.target || found.invoker.matches("a[href]")) return;
  event.preventDefault();
  act(found.invoker, found.popover, isOpen(found.popover));
}

// ─── 2. [data-popover-hover] ─────────────────────────────────────────────────

type Hover = { invoker: HTMLElement; timer?: ReturnType<typeof setTimeout> };

/** popovers which were shown by hover: popover -> the element it was shown for */
const hovered = new WeakMap<HTMLElement, Hover>();

function delays(invoker: HTMLElement): { show: number; hide: number } {
  const [s, h] = (invoker.getAttribute("data-popover-hover") || "").split(":").map((v) => parseInt(v, 10));
  return { show: s >= 0 ? s : SHOW_DELAY, hide: h >= 0 ? h : HIDE_DELAY };
}

/** which hover group (invoker + its popover) the element belongs to */
function hoverGroup(target: EventTarget | null): { popover: HTMLElement; invoker?: HTMLElement } | null {
  if (!(target instanceof Element)) return null;
  const el = target.closest<HTMLElement>(`[popover], ${HOVER}`);
  if (!el) return null;
  if (el.matches(HOVER)) {
    const popover = popoverOf(el);
    return popover ? { popover, invoker: el } : null;
  }
  return hovered.has(el) ? { popover: el } : null;
}

function onMouseOver(event: MouseEvent) {
  const group = hoverGroup(event.target);
  if (!group) return;
  const { popover, invoker } = group;
  const state = hovered.get(popover);
  clearTimeout(state?.timer);
  if (!invoker || (isOpen(popover) && state?.invoker === invoker)) return; // over the popover, or already shown
  const next: Hover = { invoker };
  next.timer = setTimeout(() => {
    if (!invoker.isConnected || !popover.isConnected) return;
    hide(popover); // shown for another element: move it
    show(popover, invoker);
  }, delays(invoker).show);
  hovered.set(popover, next);
}

function onMouseOut(event: MouseEvent) {
  const group = hoverGroup(event.target);
  if (!group) return;
  const { popover } = group;
  // moving between the element and its popover (or inside of them) is not leaving
  if (hoverGroup(event.relatedTarget)?.popover === popover) return;
  const state = hovered.get(popover);
  if (!state) return;
  clearTimeout(state.timer);
  state.timer = setTimeout(() => {
    if (popover.isConnected) hide(popover);
  }, delays(state.invoker).hide);
}

// ─── bind once ───────────────────────────────────────────────────────────────

declare global {
  interface Window {
    __popoverBound?: boolean;
  }
}

if (typeof document !== "undefined" && !window.__popoverBound) {
  window.__popoverBound = true;
  document.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("mouseover", onMouseOver);
  document.addEventListener("mouseout", onMouseOut);
}

export {};
