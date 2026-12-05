/**
 * Dragging for the demo pages (bindDrag.ts): mouse, touch and pen alike (Pointer Events).
 *
 *   drag(handle, (x, y, type) => { box.style.left = `${x}px`; box.style.top = `${y}px`; }, () => ({ x, y }));
 *
 * fetch: the position of the box when the drag starts, listener: the new one (start, every move, end).
 * The handle needs touch-action: none in css (demo.css, [data-drag-handle]), otherwise on touch screens the
 * browser scrolls the page instead of dragging.
 */
export type DragType = "start" | "move" | "end";

export function getStyle(el: Element): CSSStyleDeclaration {
  return window.getComputedStyle(el);
}

export default function drag(
  element: HTMLElement,
  listener: (x: number, y: number, type: DragType) => void,
  fetch: () => { x: number; y: number } = () => ({ x: 0, y: 0 }),
): () => void {
  function down(event: PointerEvent) {
    // main button of the mouse only; any finger, any pen
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault(); // no text selection, no emulated mouse events
    const start = { x: event.pageX, y: event.pageY };
    const origin = fetch();
    const at = (e: PointerEvent) =>
      // whole pixels: touch and zoomed pages report fractions
      [
        Math.round(origin.x + e.pageX - start.x),
        Math.round(origin.y + e.pageY - start.y),
      ] as const;

    // every move of this pointer comes to the handle, also when the finger / mouse leaves it
    element.setPointerCapture(event.pointerId);
    listener(...at(event), "start");

    const move = (e: PointerEvent) => {
      if (e.pointerId === event.pointerId) listener(...at(e), "move");
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== event.pointerId) return;
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
      listener(...at(e), "end");
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    // the system took the pointer over (a gesture, a call ...): ends where it was
    element.addEventListener("pointercancel", up);
  }

  element.addEventListener("pointerdown", down);
  return () => element.removeEventListener("pointerdown", down);
}
