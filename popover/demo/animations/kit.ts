import { gsap } from "gsap";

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

const ARROW = "M0 0 L0 15 L4 11.5 L6.8 17.5 L9.3 16.3 L6.6 10.5 L11.5 10.5 Z";

/**
 * The mouse pointer, its tip at x, y. Put it LAST in the svg (on top of everything).
 * Move it with tl.to(cursor, { x, y }) (svg units, absolute), press with click().
 *
 * It carries the parts which show a press (hidden until click()): a filled ripple and a ring growing from
 * its tip, and the arrow in the colour of the press. That colour is the css "color" of the group
 * (animations.css: blue): tl.set(cursor, { color }) BEFORE click() changes it, e.g. for a right click.
 */
export const cursor = (x: number, y: number, cls = "") =>
  `<g class="a-cursor ${cls}" transform="translate(${x} ${y})">` +
  `<circle class="a-ripple" r="0" />` +
  `<circle class="a-ring" r="0" />` +
  `<path class="a-arrow" d="${ARROW}" />` +
  `<path class="a-arrow-press" d="${ARROW}" />` +
  `</g>`;

/** how long the mark of a press stays on the stage (it fades the whole time), in seconds */
const MARK = 2.6;

type Mark = { element: SVGGElement; time: number };
const marks = new WeakMap<gsap.core.Timeline, Mark[]>();

/**
 * A press of the pointer, shown so it is not missed (also at high speed):
 *
 * - a ripple and a ring burst from its tip, the arrow dips and takes the colour of the press,
 * - a mark (a ring with a dot) is left on the stage where the press happened: it does not move with the
 *   pointer and fades out slowly, so it is still there when the eye arrives.
 *
 * Takes 0.35s, the tween after it starts when it ends (the mark fades on its own, it does not delay anything).
 * The position and the colour of the mark are those of the pointer at that moment of the timeline, so call
 * click() after the tweens which bring the pointer there.
 */
export function click(
  tl: gsap.core.Timeline,
  cursor: SVGElement,
  position?: gsap.Position,
) {
  const ripple = cursor.querySelector(".a-ripple");
  const ring = cursor.querySelector(".a-ring");
  const arrows = cursor.querySelectorAll(".a-arrow, .a-arrow-press");
  const press = cursor.querySelector(".a-arrow-press");
  tl.addLabel("a-click", position);
  const time = tl.labels["a-click"];

  // where the pointer is at that moment: look at the timeline there, then go back to the start.
  // Not past its end ("+=0.2" is): the timeline repeats, that would be the beginning of the next round
  tl.time(Math.min(time, tl.duration()), true);
  const x = Number(gsap.getProperty(cursor, "x"));
  const y = Number(gsap.getProperty(cursor, "y"));
  const color = getComputedStyle(cursor).color;
  tl.time(0, true);

  const element = document.createElementNS("http://www.w3.org/2000/svg", "g");
  element.setAttribute("class", "a-mark");
  element.setAttribute("transform", `translate(${x} ${y})`);
  element.style.color = color;
  element.innerHTML = `<circle class="a-mark-halo" r="9.6" /><circle class="a-mark-ring" r="8" /><circle class="a-mark-dot" r="2.5" />`;
  cursor.before(element); // under the pointer, above the scene
  marks.set(tl, [...(marks.get(tl) || []), { element, time }]);

  // immediateRender: false - nothing of it is seen before the press
  tl.fromTo(
    ripple,
    { attr: { r: 0 }, opacity: 0.6 },
    {
      attr: { r: 16 },
      opacity: 0,
      duration: 0.35,
      ease: "power1.out",
      immediateRender: false,
    },
    "a-click",
  );
  tl.fromTo(
    ring,
    { attr: { r: 3 }, opacity: 1 },
    {
      attr: { r: 24 },
      opacity: 0,
      duration: 0.35,
      ease: "power2.out",
      immediateRender: false,
    },
    "a-click",
  );
  // the arrow in the colour of the press: on at once, off while the burst fades
  tl.set(press, { opacity: 1 }, "a-click");
  tl.to(press, { opacity: 0, duration: 0.15, ease: "power1.in" }, "a-click+=0.2");
  tl.fromTo(
    arrows,
    { scale: 1 },
    {
      scale: 0.78,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      immediateRender: false,
    },
    "a-click",
  );
  tl.removeLabel("a-click");
  return tl;
}

/**
 * Called once by stage.ts when the timeline is built: adds the fading of the marks left by click().
 * Not done in click(): a long tween there would move everything added after it ("+=0.1" counts from the end
 * of the timeline). A mark of a press close to the end fades faster (0.6s at least), so the loop is not
 * made longer than that because of it.
 */
export function fadeMarks(tl: gsap.core.Timeline) {
  const end = tl.duration();
  for (const { element, time } of marks.get(tl) || []) {
    const duration = Math.max(0.6, Math.min(MARK, end - time));
    tl.set(element, { opacity: 1 }, time);
    tl.to(element, { opacity: 0, duration, ease: "power1.in" }, time + 0.01);
  }
  marks.delete(tl);
}
