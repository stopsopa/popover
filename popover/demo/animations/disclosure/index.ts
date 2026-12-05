import { box, click, cursor, lines } from "../kit.ts";
import type { Animation } from "../types.ts";

const X = 40;
const W = 240;
const H = 30;
/** tops of the three rows (closed) */
const ROWS = [14, 48, 82];
/** height of the content of the second row = how far everything below it is pushed */
const PUSH = 60;
/** top of the page content under the stack (closed) */
const PAGE = 126;
/** x of the "pushed" arrows, in the right margin */
const ARROW = 298;

/** "▸" with its center at x, y */
const marker = (x: number, y: number, cls = "") =>
  `<path class="a-line-dark ${cls}" d="M${x - 3} ${y - 5} L${x + 4} ${y} L${x - 3} ${y + 5} Z" />`;

/** the header of a row: marker + a bar for the title */
const header = (y: number, title: number, cls = "") =>
  marker(X + 16, y + H / 2, cls) +
  `<rect class="a-line-dark" x="${X + 30}" y="${y + H / 2 - 3}" width="${title}" height="6" rx="3" />`;

const row = (y: number, title: number, cls: string) =>
  `<g class="${cls}">${box(X, y, W, H)}${header(y, title)}</g>`;

/** an arrow in the margin: how far the things below travel. up: pointing up */
const arrow = (up: boolean, cls: string) => {
  const from = ROWS[2] + H / 2;
  const to = from + PUSH;
  const tip = up ? from : to;
  const d = up ? 6 : -6;
  return (
    `<g class="${cls}">` +
    `<path class="a-stroke a-dashed" d="M${ARROW} ${from} V${to}" />` +
    `<path class="a-stroke" d="M${ARROW - 5} ${tip + d} L${ARROW} ${tip} L${ARROW + 5} ${tip + d}" />` +
    `</g>`
  );
};

/**
 * Disclosure: a press on a row unfolds its content IN PLACE, in the flow of the page: the row grows and
 * everything under it is pushed down by exactly that height. Nothing floats, nothing is covered.
 */
export default {
  caption:
    "The content unfolds in place and pushes the rest of the page down: nothing floats above anything.",
  svg: `
    <defs>
      <clipPath id="disclosure-clip">
        <rect class="clip" x="${X}" y="${ROWS[1]}" width="${W}" height="${H}" />
      </clipPath>
    </defs>

    ${row(ROWS[0], 70, "row-1")}

    <g class="row-2">
      ${box(X, ROWS[1], W, H, "a-box frame")}
      ${header(ROWS[1], 96, "marker")}
      <g clip-path="url(#disclosure-clip)">
        ${lines(X + 30, ROWS[1] + H + 8, W - 50, 4, 11)}
      </g>
    </g>

    <g class="below">
      ${row(ROWS[2], 82, "row-3")}
      ${lines(X, PAGE, W, 3, 11)}
    </g>

    ${arrow(false, "pushed-down")}
    ${arrow(true, "pushed-up")}

    ${cursor(292, 204)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const frame = $(".frame");
    const clip = $(".clip");
    const marker = $(".marker");
    const below = $(".below");
    const down = $(".pushed-down");
    const up = $(".pushed-up");

    const origin = `${X + 16} ${ROWS[1] + H / 2}`;

    gsap.set([down, up], { opacity: 0 });
    gsap.set(marker, { svgOrigin: origin });

    const open = { duration: 0.7, ease: "power2.inOut" };
    const close = { duration: 0.55, ease: "power2.inOut" };

    tl.to(pointer, { x: 214, y: ROWS[1] + 17, duration: 0.8, ease: "power2.inOut" });

    // a press: the row unfolds, what is below travels down by the same distance
    click(tl, pointer, "+=0.15");
    tl.addLabel("open")
      .to(marker, { rotation: 90, svgOrigin: origin, duration: 0.3, ease: "power2.out" }, "open")
      .to([frame, clip], { attr: { height: H + PUSH }, ...open }, "open")
      .to(below, { y: PUSH, ...open }, "open")
      .to(down, { opacity: 1, duration: 0.2 }, "open")
      .to(down, { opacity: 0, duration: 0.4 }, "open+=1.1");

    // a press again: it folds, everything moves back up
    click(tl, pointer, "open+=2.1");
    tl.addLabel("close")
      .to(marker, { rotation: 0, svgOrigin: origin, duration: 0.3, ease: "power2.out" }, "close")
      .to([frame, clip], { attr: { height: H }, ...close }, "close")
      .to(below, { y: 0, ...close }, "close")
      .to(up, { opacity: 1, duration: 0.2 }, "close")
      .to(up, { opacity: 0, duration: 0.4 }, "close+=0.9");

    tl.to(pointer, { x: 292, y: 204, duration: 0.8, ease: "power2.inOut" }, "close+=0.8");
  },
} satisfies Animation;
