// types of drag.js (copied as it is from https://stopsopa.github.io/libs/drag.js)
export function getStyle(el: Element): CSSStyleDeclaration;

export default function drag(
  element: HTMLElement,
  listener: (x: number, y: number, type: "mousedown" | "mousemove" | "mouseup") => void,
  fetch?: () => { x: number; y: number },
): void;
