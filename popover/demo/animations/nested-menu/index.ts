import { box, button, click, cursor, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

const ROW = 24;
const PAD = 4;

type Row = {
  /** a word (rows which open a submenu) or the width of a grey bar */
  text: string | number;
  /** class of the highlight of the row, also draws the "›" arrow */
  sub?: string;
};

/** rows of a menu at x, y, w wide: highlight (hidden), text / bar, arrow */
const rows = (x: number, y: number, w: number, list: Row[]) =>
  list
    .map(({ text, sub }, i) => {
      const top = y + PAD + i * ROW;
      const mid = top + ROW / 2;
      return (
        box(x + 3, top, w - 6, ROW, `a-soft hl ${sub ?? "hl-leaf"}`) +
        (typeof text === "string"
          ? `<text class="a-label" x="${x + 12}" y="${mid}" dominant-baseline="central">${text}</text>`
          : `<rect class="a-line-dark" x="${x + 12}" y="${mid - 2}" width="${text}" height="4" rx="2" />`) +
        (sub
          ? `<path class="a-stroke" d="M${x + w - 15} ${mid - 4} l4 4 l-4 4" />`
          : "")
      );
    })
    .join("");

const menu = (x: number, y: number, w: number, list: Row[], cls: string) =>
  pop(x, y, w, list.length * ROW + PAD * 2, rows(x, y, w, list), cls);

/**
 * Nested menu: a row with an arrow opens another menu on its side, the parent stays open.
 * Three levels stepped to the right, one press outside closes the whole branch.
 */
export default {
  caption:
    "Rows with an arrow open a further menu on their side while the parent stays open; closing the parent closes the whole branch.",
  svg: `
    ${button(12, 12, 64, 30, "File", "btn")}
    ${menu(12, 48, 92, [{ text: 44 }, { text: 34 }, { text: "Share", sub: "hl-1" }, { text: 40 }], "m1")}
    ${menu(108, 96, 96, [{ text: 46 }, { text: "Export", sub: "hl-2" }, { text: 36 }], "m2")}
    ${menu(208, 120, 96, [{ text: 50 }, { text: 38 }, { text: 46 }], "m3")}
    ${cursor(262, 56)}
  `,
  play({ tl, gsap, $, $$ }) {
    const pointer = $(".a-cursor");
    const [m1, m2, m3] = [$(".m1"), $(".m2"), $(".m3")];
    const hl1 = $(".hl-1");
    const hl2 = $(".hl-2");
    // first row of the third menu: where the pointer ends
    const hl3 = $(".m3 .hl");

    gsap.set($$(".hl"), { opacity: 0 });
    gsap.set(m1, { opacity: 0, y: -6 });
    gsap.set([m2, m3], { opacity: 0, x: -8 });

    const move = { duration: 0.55, ease: "power2.inOut" };
    const open = { opacity: 1, x: 0, y: 0, duration: 0.2, ease: "power2.out" };
    const on = { opacity: 1, duration: 0.12 };
    const off = { opacity: 0, duration: 0.12 };

    // level 1: a press on the button
    tl.to(pointer, { x: 46, y: 28, duration: 0.7, ease: "power2.inOut" });
    click(tl, pointer);
    tl.to(m1, open, "<0.1")
      // level 2: the pointer rests on a row with an arrow
      .to(pointer, { x: 70, y: 114, ...move }, "+=0.35")
      .to(hl1, on, "<0.4")
      .to(m2, open, "+=0.2")
      // level 3: the same inside of the second menu (the first row stays highlighted: the open path)
      .to(pointer, { x: 168, y: 138, ...move }, "+=0.45")
      .to(hl2, on, "<0.4")
      .to(m3, open, "+=0.2")
      .to(pointer, { x: 268, y: 138, ...move }, "+=0.45")
      .to(hl3, on, "<0.4")
      // outside: one press closes all of the levels at once
      .to(pointer, { x: 262, y: 56, ...move }, "+=0.8")
      .to(hl3, off, "<0.1");
    click(tl, pointer, "+=0.15");
    tl.to(
      [m1, m2, m3],
      { opacity: 0, duration: 0.18, ease: "power2.in" },
      "<0.1",
    ).to({}, { duration: 0.3 });
  },
} satisfies Animation;
