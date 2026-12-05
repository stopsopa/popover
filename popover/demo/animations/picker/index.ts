import { box, click, cursor, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

/**
 * Picker: a button at the end of a field opens a widget (here a calendar) anchored under the field,
 * a press on one of its cells closes it and the chosen value lands in the field.
 */

// the field and the widget under it share the left edge and the width: the widget is anchored to the FIELD
const X = 60;
const W = 200;
const FIELD = { y: 16, h: 32 };
const POP = { y: 54, h: 154 };

// the grid of days: May 2026, weeks start on Monday, the 1st is a Friday
const COL = 26;
const ROW = 21;
const GRID = { x: X + 9, y: 94 };
const OFFSET = 4;
const DAYS = 31;
const FROM = 12;
const TO = 21;
// a cell on the way of the pointer, only hovered
const VIA = 15;

const DARK = "#3c4043";
const LIGHT = "#fff";

const center = (day: number) => {
  const index = day - 1 + OFFSET;
  return {
    x: GRID.x + COL / 2 + (index % 7) * COL,
    y: GRID.y + ROW / 2 + Math.floor(index / 7) * ROW,
  };
};

const text = (x: number, y: number, content: string, cls: string, anchor = "middle") =>
  `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central">${content}</text>`;

const mark = (day: number, cls: string) => {
  const { x, y } = center(day);
  return `<circle class="${cls}" cx="${x}" cy="${y}" r="9" />`;
};

const weekdays = ["M", "T", "W", "T", "F", "S", "S"]
  .map((name, i) => text(GRID.x + COL / 2 + i * COL, 84, name, "a-label a-label-small a-label-muted"))
  .join("");

const days = Array.from({ length: DAYS }, (_, i) => {
  const day = i + 1;
  const { x, y } = center(day);
  return text(x, y, String(day), `a-label day day-${day}${day === FROM ? " a-label-inv" : ""}`);
}).join("");

const calendar =
  // header: month, previous / next
  text(X + W / 2, 66, "May 2026", "a-label") +
  `<path class="a-stroke-muted" d="M${X + 20} 62 l-4 4 l4 4" />` +
  `<path class="a-stroke-muted" d="M${X + W - 20} 62 l4 4 l-4 4" />` +
  weekdays +
  // under the numbers: the cell under the pointer, the current value, the picked one
  `<circle class="a-soft hover" cx="${center(VIA).x}" cy="${center(VIA).y}" r="9" />` +
  mark(FROM, "a-accent sel-from") +
  mark(TO, "a-accent sel-to") +
  days;

// the calendar glyph of the button, 14 x 14, its top left corner at x, y
const glyph = (x: number, y: number) =>
  `<g fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">` +
  `<rect x="${x}" y="${y + 2}" width="14" height="12" rx="2" />` +
  `<path d="M${x} ${y + 6} h14 M${x + 4} ${y} v3.5 M${x + 10} ${y} v3.5" />` +
  `</g>`;

const BTN = { x: X + W - 29, y: FIELD.y + 3, size: 26 };

export default {
  caption:
    "A widget opened next to a field to choose a value: pick a cell, it closes and the value lands in the field.",
  svg: `
    ${box(X, FIELD.y, W, FIELD.h, "a-box field")}
    <rect class="a-soft flash" x="${X + 6}" y="${FIELD.y + 6}" width="58" height="${FIELD.h - 12}" rx="3" />
    ${text(X + 12, FIELD.y + FIELD.h / 2, `${FROM} May`, "a-label value-from", "start")}
    ${text(X + 12, FIELD.y + FIELD.h / 2, `${TO} May`, "a-label value-to", "start")}
    <g class="a-btn-g open">
      ${box(BTN.x, BTN.y, BTN.size, BTN.size, "a-btn")}
      ${glyph(BTN.x + 6, BTN.y + 6)}
    </g>
    ${pop(X, POP.y, W, POP.h, calendar, "cal")}
    ${cursor(292, 196)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const field = $(".field");
    const cal = $(".cal");
    const hover = $(".hover");
    const flash = $(".flash");

    gsap.set(cal, { opacity: 0, y: -8 });
    gsap.set([hover, flash, $(".sel-to"), $(".value-to")], { opacity: 0 });

    // the tip of the pointer a bit below the number, so the number stays readable
    const over = (day: number) => ({ x: center(day).x + 4, y: center(day).y + 5 });
    // movement of the hover mark, relative to the cell where it is drawn
    const shift = (day: number) => ({
      x: center(day).x - center(VIA).x,
      y: center(day).y - center(VIA).y,
    });

    // 1. a press on the button at the end of the field
    tl.to(pointer, {
      x: BTN.x + BTN.size / 2,
      y: BTN.y + BTN.size / 2 + 2,
      duration: 0.8,
      ease: "power2.inOut",
    });
    click(tl, pointer, "+=0.15");

    // 2. the widget opens under the field
    tl.to(cal, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, "-=0.15")
      .to(field, { stroke: "#1a73e8", duration: 0.2 }, "<")

      // 3. the pointer wanders over the grid
      .to(pointer, { ...over(VIA), duration: 0.7, ease: "power2.inOut" }, "+=0.5")
      .to(hover, { opacity: 1, duration: 0.15 }, "-=0.2")
      .to(pointer, { ...over(TO), duration: 0.5, ease: "power2.inOut" }, "+=0.3")
      .to(hover, { ...shift(TO), duration: 0.01 }, "-=0.25");

    // 4. a press on another day: it becomes the selected one
    click(tl, pointer, "+=0.35");
    tl.to($(".sel-from"), { opacity: 0, duration: 0.15 }, "-=0.25")
      .to($(`.day-${FROM}`), { fill: DARK, duration: 0.15 }, "<")
      .to($(".sel-to"), { opacity: 1, duration: 0.15 }, "<")
      .to($(`.day-${TO}`), { fill: LIGHT, duration: 0.15 }, "<")

      // 5. the widget closes, the value in the field is the picked one
      .to(cal, { opacity: 0, y: -8, duration: 0.2, ease: "power2.in" }, "+=0.3")
      .to(field, { stroke: "#dadce0", duration: 0.2 }, "<")
      .to($(".value-from"), { opacity: 0, duration: 0.15 }, "<0.1")
      .to($(".value-to"), { opacity: 1, duration: 0.15 }, "<")
      .to(flash, { opacity: 1, duration: 0.15 }, "<")
      .to(flash, { opacity: 0, duration: 0.6, ease: "power1.in" }, "+=0.5")

      // 6. back to the beginning
      .to(pointer, { x: 292, y: 196, duration: 0.8, ease: "power2.inOut" }, "-=0.3")
      .to($(".value-to"), { opacity: 0, duration: 0.25 }, "+=0.4")
      .to($(".value-from"), { opacity: 1, duration: 0.25 }, "<");
  },
} satisfies Animation;
