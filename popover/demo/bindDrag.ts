import drag, { getStyle } from "./drag/drag.js";

/**
 * Only for the demo pages (drag.js): the box has to be position: absolute.
 * It is dragged by its [data-drag-handle], or by itself when there is none.
 */
const bound = new WeakSet<Element>();

export function dragBox(box: HTMLElement) {
  if (bound.has(box)) return;
  bound.add(box);
  drag(
    box.querySelector<HTMLElement>("[data-drag-handle]") || box,
    (x, y) => {
      box.style.left = `${x}px`;
      box.style.top = `${y}px`;
    },
    () => {
      const s = getStyle(box);
      return { x: parseInt(s.left, 10) || 0, y: parseInt(s.top, 10) || 0 };
    },
  );
}

/** makes every [data-drag] element inside of root draggable */
export default function bindDrag(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-drag]").forEach(dragBox);
}
