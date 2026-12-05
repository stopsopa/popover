import { box, button, click, cursor, lines, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

/** the button and the menu share the left edge */
const LEFT = 84;
const BTN = { y: 22, w: 104, h: 36 };
const MENU = { y: BTN.y + BTN.h + 6, w: 152, pad: 6 };
const ROW_H = 30;
const ROWS = ["Edit", "Copy", "Share", "Delete"];
/** index of the row which gets pressed */
const PICK = 2;

const MENU_H = ROWS.length * ROW_H + 2 * MENU.pad;
const rowY = (i: number) => MENU.y + MENU.pad + i * ROW_H;
/** where the tip of the pointer rests on a row */
const rowPoint = (i: number) => ({ x: LEFT + 96, y: rowY(i) + ROW_H / 2 + 2 });

const rows = ROWS.map(
  (text, i) =>
    `<rect class="a-soft hl hl-${i}" x="${LEFT + 4}" y="${rowY(i) + 1}" width="${MENU.w - 8}" height="${ROW_H - 2}" rx="3" />` +
    `<rect class="a-line-dark" x="${LEFT + 14}" y="${rowY(i) + ROW_H / 2 - 4}" width="8" height="8" rx="2" />` +
    `<text class="a-label" x="${LEFT + 32}" y="${rowY(i) + ROW_H / 2}" dominant-baseline="central">${text}</text>`,
).join("");

/**
 * Dropdown menu: a press of the button drops a list of actions under it (left edges aligned), the pointer
 * walks the rows (each highlights), a press of a row runs the action and closes the whole menu.
 */
export default {
  caption:
    "A button drops a list of actions right under it: rows highlight under the pointer, choosing one closes the menu.",
  svg: `
    ${box(16, 76, 288, 128)}
    ${lines(32, 96, 256, 5, 22)}
    ${lines(204, 36, 84, 2, 10)}
    ${button(LEFT, BTN.y, BTN.w, BTN.h, "Actions ▾", "trigger")}
    ${pop(LEFT, MENU.y, MENU.w, MENU_H, rows, "menu")}
    ${cursor(286, 196)}
  `,
  play({ tl, gsap, $, $$ }) {
    const pointer = $(".a-cursor");
    const trigger = $(".trigger .a-btn");
    const menu = $(".menu");
    const hl = $$(".hl");

    gsap.set(hl, { opacity: 0 });
    // drops out of the bottom edge of the button
    gsap.set(menu, {
      opacity: 0,
      scaleY: 0.6,
      y: -4,
      svgOrigin: `${LEFT} ${MENU.y}`,
    });

    const on = { opacity: 1, duration: 0.12 };
    const off = { opacity: 0, duration: 0.12 };

    tl.to(pointer, {
      x: LEFT + 62,
      y: BTN.y + BTN.h / 2 + 4,
      duration: 0.8,
      ease: "power2.inOut",
    });

    // press: the menu drops down, the button stays "pressed" as long as it is open
    click(tl, pointer, "+=0.2");
    tl.to(trigger, { fill: "#174ea6", duration: 0.15 }, "<0.1").to(
      menu,
      { opacity: 1, scaleY: 1, y: 0, duration: 0.25, ease: "power2.out" },
      "<",
    );

    // down the rows: each one highlights while the pointer is over it
    for (let i = 0; i <= PICK; i += 1) {
      tl.to(
        pointer,
        { ...rowPoint(i), duration: i ? 0.3 : 0.45, ease: "power2.inOut" },
        i ? "+=0.3" : "+=0.5",
      );
      if (i) tl.to(hl[i - 1], off, "<0.1");
      tl.to(hl[i], on, i ? "<" : "<0.3");
    }

    // press of a row: it flashes, then the whole menu is gone
    click(tl, pointer, "+=0.4");
    tl.to(
      hl[PICK],
      { fill: "#8ab4f8", duration: 0.09, yoyo: true, repeat: 3 },
      "<0.05",
    )
      .to(
        menu,
        { opacity: 0, scaleY: 0.6, y: -4, duration: 0.2, ease: "power2.in" },
        "+=0.1",
      )
      .to(trigger, { fill: "#1a73e8", duration: 0.15 }, "<")
      .set(hl[PICK], { opacity: 0 })
      .to(
        pointer,
        { x: 286, y: 196, duration: 0.8, ease: "power2.inOut" },
        "+=0.3",
      );
  },
} satisfies Animation;
