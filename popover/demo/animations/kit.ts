/**
 * Shared pieces of the animations, so all of them look like one family.
 * Markup helpers return strings for Animation.svg, timeline helpers add tweens to the timeline.
 * Classes (a-*) are styled in ./animations.css.
 */

const attrs = (extra = "") => (extra ? ` ${extra}` : "");

/** a box of the page: a card, an input, a row. cls: additional classes ("a-box my-row") */
export const box = (
  x: number,
  y: number,
  w: number,
  h: number,
  cls = "a-box",
  extra = "",
) =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"${attrs(extra)} />`;

/** text centered in the rect x, y, w, h */
export const label = (
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  cls = "a-label",
) =>
  `<text class="${cls}" x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" dominant-baseline="central">${text}</text>`;

/** the element which opens things: a blue button with a label. Wrapped in <g class="a-btn-g {cls}"> */
export const button = (
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  cls = "",
) =>
  `<g class="a-btn-g ${cls}">${box(x, y, w, h, "a-btn")}${label(x, y, w, h, text, "a-label a-label-inv")}</g>`;

/** grey bars standing for lines of text: count bars, the last one shorter */
export const lines = (
  x: number,
  y: number,
  w: number,
  count = 3,
  gap = 10,
  cls = "a-line",
) =>
  Array.from({ length: count }, (_, i) => {
    const width = i === count - 1 && count > 1 ? Math.round(w * 0.6) : w;
    return `<rect class="${cls}" x="${x}" y="${y + i * gap}" width="${width}" height="4" rx="2" />`;
  }).join("");

/**
 * The floating thing (tooltip, menu, panel): white box with a blue border and a shadow, content inside.
 * Wrapped in <g class="a-pop-g {cls}">: animate the group (opacity, scale, y).
 * boxCls "a-pop-dark": the dark variant (tooltip, toast), use a-label-inv / a-line-inv inside.
 */
export const pop = (
  x: number,
  y: number,
  w: number,
  h: number,
  content = "",
  cls = "",
  boxCls = "a-pop",
) => `<g class="a-pop-g ${cls}">${box(x, y, w, h, boxCls)}${content}</g>`;

/**
 * The mouse pointer, its tip at x, y. Put it LAST in the svg (on top of everything).
 * Move it with tl.to(cursor, { x, y }) (svg units, absolute), press with click().
 */
export const cursor = (x: number, y: number, cls = "") =>
  `<g class="a-cursor ${cls}" transform="translate(${x} ${y})">` +
  `<circle class="a-ripple" r="0" />` +
  `<path class="a-arrow" d="M0 0 L0 15 L4 11.5 L6.8 17.5 L9.3 16.3 L6.6 10.5 L11.5 10.5 Z" />` +
  `</g>`;

/** a press of the pointer: ripple around its tip. Takes 0.35s, the tween after it starts when it ends */
export function click(
  tl: gsap.core.Timeline,
  cursor: SVGElement,
  position?: gsap.Position,
) {
  const ripple = cursor.querySelector(".a-ripple");
  const arrow = cursor.querySelector(".a-arrow");
  tl.addLabel("a-click", position);
  tl.fromTo(
    ripple,
    { attr: { r: 0 }, opacity: 0.55 },
    { attr: { r: 14 }, opacity: 0, duration: 0.35, ease: "power1.out" },
    "a-click",
  );
  tl.fromTo(
    arrow,
    { scale: 1 },
    { scale: 0.82, duration: 0.1, yoyo: true, repeat: 1 },
    "a-click",
  );
  tl.removeLabel("a-click");
  return tl;
}
