import { box, click, cursor, label, lines } from "../kit.ts";
import type { Animation } from "../types.ts";

const ROW_X = 16;
const ROW_W = 180;
const ROW_H = 40;
const ROW_GAP = 10;
const ROWS_Y = 40;

/** a row of the list: avatar, two lines of text, a small red delete button at its right end */
const row = (index: number) => {
  const y = ROWS_Y + index * (ROW_H + ROW_GAP);
  const bx = ROW_X + ROW_W - 34;
  const by = y + 7;
  const cx = bx + 13;
  const cy = by + 13;
  return (
    `<g class="row row-${index}">` +
    box(ROW_X, y, ROW_W, ROW_H) +
    `<circle class="a-soft" cx="${ROW_X + 20}" cy="${y + 20}" r="10" />` +
    lines(ROW_X + 40, y + 13, 86 - index * 12, 2, 10) +
    `<g class="del">` +
    box(bx, by, 26, 26, "a-danger") +
    `<path d="M${cx - 4.5} ${cy - 4.5} L${cx + 4.5} ${cy + 4.5} M${cx + 4.5} ${cy - 4.5} L${cx - 4.5} ${cy + 4.5}" ` +
    `style="fill: none; stroke: #fff; stroke-width: 2; stroke-linecap: round" />` +
    `</g>` +
    `</g>`
  );
};

/**
 * Popconfirm: the press of a destructive button does not do the thing yet. A small question pops up right
 * at the button (No / Yes), and only "Yes" removes the row.
 */
export default {
  caption:
    "A small question right at a destructive button: the press only asks, the row is removed after “Yes”.",
  svg: `
    ${row(0)}
    ${row(1)}
    ${row(2)}
    <g class="a-pop-g confirm">
      <path class="a-pop" d="M204 76 h102 a4 4 0 0 1 4 4 v60 a4 4 0 0 1 -4 4 h-102 a4 4 0 0 1 -4 -4 v-24 l-6 -6 l6 -6 v-24 a4 4 0 0 1 4 -4 z" />
      ${label(200, 82, 110, 20, "Sure?")}
      ${box(208, 108, 44, 26)}
      ${label(208, 108, 44, 26, "No")}
      <g class="yes">
        ${box(258, 108, 44, 26, "a-danger")}
        ${label(258, 108, 44, 26, "Yes", "a-label a-label-inv")}
      </g>
    </g>
    ${cursor(292, 196)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const confirm = $(".confirm");
    const doomed = $(".row-1");
    const below = $(".row-2");
    const del = $(".row-1 .del");
    const yes = $(".yes");

    // grows out of the tip of its arrow, which touches the delete button
    gsap.set(confirm, { opacity: 0, scale: 0.6, svgOrigin: "194 110" });

    const press = (target: SVGElement, origin: string) =>
      tl.to(
        target,
        { scale: 0.9, svgOrigin: origin, duration: 0.1, yoyo: true, repeat: 1 },
        "<",
      );

    // 1. the destructive press...
    tl.to(pointer, { x: 176, y: 112, duration: 0.8, ease: "power2.inOut" });
    click(tl, pointer, "+=0.15");
    press(del, "175 110");

    // 2. ...only asks: the row is still there
    tl.to(
      confirm,
      { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(1.6)" },
      "<0.15",
    );

    // 3. the answer
    tl.to(
      pointer,
      { x: 291, y: 125, duration: 0.6, ease: "power2.inOut" },
      "+=1",
    );
    click(tl, pointer, "+=0.3");
    press(yes, "280 121");

    tl.to(
      confirm,
      { opacity: 0, scale: 0.6, duration: 0.18, ease: "power2.in" },
      "<0.2",
    );

    // 4. only now the row is removed, the one below moves up
    tl.to(doomed, { opacity: 0, x: -14, duration: 0.35, ease: "power2.in" })
      .to(
        below,
        { y: -(ROW_H + ROW_GAP), duration: 0.45, ease: "power2.inOut" },
        "<0.2",
      )
      .to(
        pointer,
        { x: 292, y: 196, duration: 0.8, ease: "power2.inOut" },
        "<0.1",
      );

    // back to the initial state for the next round
    tl.to(below, { y: 0, duration: 0.4, ease: "power2.inOut" }, "+=0.9").to(
      doomed,
      { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" },
      "<0.15",
    );
  },
} satisfies Animation;
