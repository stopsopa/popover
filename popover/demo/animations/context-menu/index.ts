import { box, click, cursor, label, lines } from "../kit.ts";
import type { Animation } from "../types.ts";

/**
 * Context menu: no button. A RIGHT click on an element opens the menu of actions for that element,
 * its corner at the tip of the pointer. Another element, another right click: the same menu, over there.
 */

// the grid of files: 3 columns x 2 rows
const CARD_W = 84;
const CARD_H = 72;
const COLS = [20, 118, 216];
const ROWS = [16, 102];

// the menu, drawn at 0 0 and moved to the pointer
const MENU_W = 84;
const ITEM_H = 20;
const ITEMS = ["Open", "Rename", "Delete"];
const MENU_H = ITEMS.length * ITEM_H + 10;

// where the pointer right-clicks: on the first card, then on the middle card of the second row
const FIRST = { x: 66, y: 56, card: 0 };
const SECOND = { x: 176, y: 124, card: 4 };
const REST = { x: 292, y: 198 };

const RIGHT = "#f9ab00";
const LEFT = "#1a73e8";

const card = (x: number, y: number) =>
  box(x, y, CARD_W, CARD_H) +
  `<rect class="a-soft" x="${x + 10}" y="${y + 10}" width="${CARD_W - 20}" height="36" rx="3" />` +
  lines(x + 10, y + 56, 44, 1);

const cards = ROWS.flatMap((y) => COLS.map((x) => ({ x, y })));

// "this is the element the menu is for"
const outline = ({ x, y }: { x: number; y: number }) =>
  `<rect class="a-stroke sel" x="${x}" y="${y}" width="${CARD_W}" height="${CARD_H}" rx="4" style="stroke-width: 2.5" />`;

const menu =
  `<g class="menu"><g class="menu-in">` +
  box(0, 0, MENU_W, MENU_H, "a-pop") +
  ITEMS.map(
    (text, i) =>
      `<text class="a-label" x="16"${text === "Delete" ? ' style="fill: #d93025"' : ""} y="${5 + i * ITEM_H + ITEM_H / 2}" dominant-baseline="central">${text}</text>`,
  ).join("") +
  `</g></g>`;

// a badge above the pointer: a mouse with its right button lit + "right click"
const badge =
  `<g class="badge"><g class="badge-in">` +
  box(0, 0, 84, 24, "a-pop-dark") +
  `<g transform="translate(8 4)">` +
  `<rect width="12" height="16" rx="6" fill="#fff" />` +
  `<path d="M6 0 a6 6 0 0 1 6 6 V7 H6 Z" fill="${RIGHT}" />` +
  `<path d="M6 0 V7 M0 7 H12" fill="none" stroke="#3c4043" stroke-width="1" />` +
  `</g>` +
  label(22, 0, 58, 24, "right click", "a-label a-label-inv") +
  `</g></g>`;

export default {
  caption:
    "No button: a right click on an element opens the menu of actions for that element, right at the pointer.",
  svg: `
    ${cards.map(({ x, y }) => card(x, y)).join("")}
    ${outline(cards[FIRST.card])}
    ${outline(cards[SECOND.card])}
    ${menu}
    ${badge}
    ${cursor(REST.x, REST.y)}
  `,
  play({ tl, gsap, $, $$ }) {
    const pointer = $(".a-cursor");
    // the colour of a press (and of the mark it leaves): css color of the pointer
    const ripple = pointer;
    const menuAt = $(".menu");
    const menuIn = $(".menu-in");
    const badgeAt = $(".badge");
    const badgeIn = $(".badge-in");
    const [selFirst, selSecond] = $$(".sel");

    const badgeXY = (p: { x: number; y: number }) => ({
      x: p.x - 8,
      y: p.y - 32,
    });

    gsap.set([selFirst, selSecond, badgeIn], { opacity: 0 });
    gsap.set(menuIn, { opacity: 0, scale: 0.6, transformOrigin: "0 0" });
    gsap.set(menuAt, { x: FIRST.x, y: FIRST.y });
    gsap.set(badgeAt, badgeXY(FIRST));
    gsap.set(badgeIn, { y: 4 });
    gsap.set(ripple, { color: RIGHT });

    const open = { opacity: 1, scale: 1, duration: 0.18, ease: "power2.out" };
    const close = { opacity: 0, scale: 0.6, duration: 0.12, ease: "power2.in" };

    /** the right click at p: the ripple, the badge, returns the label of the moment of the press */
    const rightClick = (p: { x: number; y: number }, name: string) => {
      tl.addLabel(name, "+=0.15")
        .set(ripple, { color: RIGHT }, name)
        .set(badgeAt, badgeXY(p), name)
        .to(badgeIn, { opacity: 1, y: 0, duration: 0.15 }, name)
        .to(badgeIn, { opacity: 0, y: 4, duration: 0.2 }, `${name}+=1.1`);
      click(tl, pointer, name);
    };

    // 1. the first file
    tl.to(pointer, { ...FIRST, duration: 0.8, ease: "power2.inOut" });
    rightClick(FIRST, "one");
    tl.to(selFirst, { opacity: 1, duration: 0.12 }, "one+=0.08")
      .to(menuIn, open, "one+=0.1")
      // 2. another file: the menu stays where it was until the next right click
      .to(
        pointer,
        { ...SECOND, duration: 0.7, ease: "power2.inOut" },
        "one+=1.5",
      );
    rightClick(SECOND, "two");
    tl.to(menuIn, close, "two")
      .to(selFirst, { opacity: 0, duration: 0.12 }, "two")
      .to(selSecond, { opacity: 1, duration: 0.12 }, "two+=0.08")
      // the same menu, now at the new position of the pointer
      .set(menuAt, { x: SECOND.x, y: SECOND.y }, "two+=0.12")
      .to(menuIn, open, "two+=0.14")
      // 3. a plain click somewhere else closes it
      .to(pointer, { ...REST, duration: 0.7, ease: "power2.inOut" }, "two+=1.6")
      .set(ripple, { color: LEFT });
    click(tl, pointer, "+=0.1");
    tl.to(menuIn, close, "<0.05").to(
      selSecond,
      { opacity: 0, duration: 0.15 },
      "<",
    );
  },
} satisfies Animation;
