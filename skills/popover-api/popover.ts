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
  const popover = document.getElementById(
    invoker.getAttribute("popovertarget") || "",
  );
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
function customInvoker(
  target: EventTarget | null,
): { invoker: HTMLElement; popover: HTMLElement } | null {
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
  pressed = found
    ? { invoker: found.invoker, wasOpen: isOpen(found.popover) }
    : null;
}

function onClick(event: MouseEvent) {
  const found = customInvoker(event.target);
  if (!found) return;
  const wasOpen =
    pressed?.invoker === found.invoker
      ? pressed.wasOpen
      : isOpen(found.popover);
  pressed = null;
  act(found.invoker, found.popover, wasOpen);
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key !== "Enter" && event.key !== " ") return;
  const found = customInvoker(event.target);
  // only when the invoker itself has focus. <a href> gets "click" from Enter on its own
  if (
    !found ||
    found.invoker !== event.target ||
    found.invoker.matches("a[href]")
  )
    return;
  event.preventDefault();
  act(found.invoker, found.popover, isOpen(found.popover));
}

// ─── 2. [data-popover-hover] ─────────────────────────────────────────────────

type Hover = {
  invoker: HTMLElement;
  showTimer?: ReturnType<typeof setTimeout>;
  hideTimer?: ReturnType<typeof setTimeout>;
};

/** popovers shown (or about to be shown) by hover: popover -> the element it is shown for */
const hovered = new Map<HTMLElement, Hover>();

function delays(invoker: HTMLElement): { show: number; hide: number } {
  const [s, h] = (invoker.getAttribute("data-popover-hover") || "")
    .split(":")
    .map((v) => parseInt(v, 10));
  return { show: s >= 0 ? s : SHOW_DELAY, hide: h >= 0 ? h : HIDE_DELAY };
}

/**
 * the pointer is "inside" while it is over the invoker or the popover, by DOM, not by the screen: a submenu
 * placed inside of its row (or inside of the popover) counts, wherever the top layer shows it. So moving from
 * a row to a row of its submenu, any level deep, never closes the levels above
 */
const inside = (
  node: EventTarget | null,
  popover: HTMLElement,
  { invoker }: Hover,
) => node instanceof Node && (popover.contains(node) || invoker.contains(node));

function onMouseOver(event: MouseEvent) {
  // back inside: cancel the hiding
  for (const [popover, state] of hovered) {
    if (inside(event.target, popover, state)) clearTimeout(state.hideTimer);
  }

  // over an invoker (the innermost one): show its popover after the delay
  const invoker =
    event.target instanceof Element
      ? event.target.closest<HTMLElement>(HOVER)
      : null;
  const popover = invoker && popoverOf(invoker);
  if (!invoker || !popover) return;
  const state = hovered.get(popover);
  if (state?.invoker === invoker && (isOpen(popover) || state.showTimer))
    return; // shown / on its way
  if (state) clearTimeout(state.showTimer);
  const next: Hover = { invoker };
  next.showTimer = setTimeout(() => {
    next.showTimer = undefined;
    if (!invoker.isConnected || !popover.isConnected) return;
    if (isOpen(popover) && state?.invoker !== invoker) hide(popover); // shown for another element: move it
    show(popover, invoker);
  }, delays(invoker).show);
  hovered.set(popover, next);
}

function onMouseOut(event: MouseEvent) {
  for (const [popover, state] of hovered) {
    // moving inside (also into a nested level) is not leaving
    if (
      !inside(event.target, popover, state) ||
      inside(event.relatedTarget, popover, state)
    )
      continue;
    clearTimeout(state.showTimer);
    state.showTimer = undefined;
    clearTimeout(state.hideTimer);
    state.hideTimer = setTimeout(() => {
      hovered.delete(popover);
      if (popover.isConnected) hide(popover);
    }, delays(state.invoker).hide);
  }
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
