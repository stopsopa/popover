import { createQueryParams } from "../queryparams/core/queryParams.ts";
import { createLocationStore } from "../queryparams/core/locationStore.ts";

import drag, { getStyle } from "./drag.ts";
import { dragConfig } from "./urlState.ts";

/**
 * Only for the demo pages (drag.ts): the box has to be position: absolute. Mouse, touch and pen.
 * It is dragged by any of its [data-drag-handle] elements, or by itself when there is none.
 *
 * data-drag="name": the position is kept in the url (?d=name.130.100), written when the box is
 * dropped. The name has to be unique on the page and the same in both flavours of the demo.
 */
const store = createLocationStore(createQueryParams(dragConfig));

const bound = new WeakSet<Element>();

function place(box: HTMLElement) {
  const position = store.getParams().boxes[box.dataset.drag || ""];
  if (position) {
    box.style.left = `${position[0]}px`;
    box.style.top = `${position[1]}px`;
  }
}

export function dragBox(box: HTMLElement) {
  if (bound.has(box)) return;
  bound.add(box);
  place(box); // url -> box
  const listener = (x: number, y: number, type: string) => {
    box.style.left = `${x}px`;
    box.style.top = `${y}px`;
    // box -> url, once: when it is dropped
    if (type === "end" && box.dataset.drag) {
      store.setParam("boxes", { ...store.getParams().boxes, [box.dataset.drag]: [x, y] });
    }
  };
  const fetch = () => {
    const s = getStyle(box);
    return { x: parseInt(s.left, 10) || 0, y: parseInt(s.top, 10) || 0 };
  };
  // a box can have several handles (one can be covered by a popover)
  const handles = box.querySelectorAll<HTMLElement>("[data-drag-handle]");
  (handles.length ? [...handles] : [box]).forEach((handle) => drag(handle, listener, fetch));
}

/** makes every [data-drag] element inside of root draggable */
export default function bindDrag(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-drag]").forEach(dragBox);
}
