import { box, click, cursor, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

/**
 * Combobox list: typing in a text field opens a list of options under it (as wide as the field),
 * every further character filters it: options which do not match disappear, the rest move up.
 * Choosing one closes the list and puts the full value into the field.
 */

const X = 60;
const W = 200;
const INPUT_Y = 16;
const INPUT_H = 34;
const LIST_Y = INPUT_Y + INPUT_H + 4;
const PAD = 4;
const ROW = 26;
const TEXT_X = X + 14;
const INPUT_MID = INPUT_Y + INPUT_H / 2;
/** advance of one character of the 11px monospace font, used when the text can not be measured */
const CHAR = 6.62;

const options = ["Bari", "Beirut", "Bergen", "Berlin", "Bonn"];
/** what is in the field, step by step. The last one is the chosen option */
const typed = ["b", "be", "ber"];
const chosen = "Berlin";

const listHeight = (rows: number) => rows * ROW + PAD * 2;

/** letters 1, 2, 3 of an option in their own tspan (c1, c2, c3): the matching prefix gets the accent colour */
const option = (name: string, i: number) => {
  const y = LIST_Y + PAD + i * ROW;
  const prefix = [...name.slice(0, 3)]
    .map((char, n) => `<tspan class="c${n + 1}">${char}</tspan>`)
    .join("");
  return (
    `<g class="opt opt-${name.toLowerCase()}">` +
    `<rect class="a-soft opt-hl" x="${X + PAD}" y="${y + 1}" width="${W - PAD * 2}" height="${ROW - 2}" rx="3" opacity="0" />` +
    `<text class="a-label" x="${TEXT_X}" y="${y + ROW / 2}" dominant-baseline="central">${prefix}${name.slice(3)}</text>` +
    `</g>`
  );
};

const value = (text: string, cls: string) =>
  `<text class="a-label a-mono value ${cls}" x="${TEXT_X}" y="${INPUT_MID}" dominant-baseline="central" opacity="0">${text}</text>`;

export default {
  caption:
    "A list of options under a text field, filtered while typing: every character makes it shorter, choosing an option fills the field.",
  svg: `
    ${box(X, INPUT_Y, W, INPUT_H, "a-box", 'style="stroke: #1a73e8; stroke-width: 1.5"')}
    ${typed.map((text, i) => value(text, `value-${i}`)).join("")}
    ${value(chosen, "value-chosen")}
    <rect class="a-accent caret" x="${TEXT_X}" y="${INPUT_MID - 8}" width="1.5" height="16" />
    ${pop(X, LIST_Y, W, listHeight(options.length), options.map(option).join(""), "list")}
    ${cursor(292, 204)}
  `,
  play({ tl, gsap, $, $$ }) {
    const pointer = $(".a-cursor");
    const list = $(".list");
    const frame = $(".list .a-pop");
    const caret = $(".caret");
    const values = typed.map((_, i) => $<SVGTextElement>(`.value-${i}`));
    const full = $<SVGTextElement>(".value-chosen");
    const opt = (name: string) => $(`.opt-${name}`);

    /** x offset of the caret behind the text */
    const end = (el: SVGTextElement) => {
      const fallback = (el.textContent?.length ?? 0) * CHAR;
      try {
        return (el.getComputedTextLength() || fallback) + 1.5;
      } catch {
        return fallback + 1.5;
      }
    };

    gsap.set(list, { opacity: 0, y: -6 });

    const ACCENT = "#1a73e8";
    const move = { duration: 0.3, ease: "power2.inOut" };
    const gone = { opacity: 0, duration: 0.18, ease: "power1.in" };

    /** a key press: the next text in the field, the caret behind it */
    const type = (i: number, at: number) => {
      if (i > 0) tl.set(values[i - 1], { opacity: 0 }, at);
      tl.set(values[i], { opacity: 1 }, at);
      tl.set(caret, { x: end(values[i]) }, at);
      tl.to($$(`.list .c${i + 1}`), { fill: ACCENT, duration: 0.15 }, at);
    };

    // "b": the list opens under the field, all options match
    type(0, 0.7);
    tl.to(list, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, 0.7);

    // "be": Bari and Bonn are gone, the rest moves up
    type(1, 1.7);
    tl.to([opt("bari"), opt("bonn")], gone, 1.7)
      .to([opt("beirut"), opt("bergen"), opt("berlin")], { y: -ROW, ...move }, 1.8)
      .to(frame, { attr: { height: listHeight(3) }, ...move }, 1.8);

    // "ber": Beirut is gone
    type(2, 2.7);
    tl.to(opt("beirut"), gone, 2.7)
      .to([opt("bergen"), opt("berlin")], { y: -ROW * 2, ...move }, 2.8)
      .to(frame, { attr: { height: listHeight(2) }, ...move }, 2.8);

    // one of what is left is chosen
    const target = { x: 170, y: LIST_Y + PAD + ROW * 1.5 + 2 };
    tl.to(pointer, { ...target, duration: 0.8, ease: "power2.inOut" }, 3.3)
      .to(".opt-berlin .opt-hl", { opacity: 1, duration: 0.15 }, 3.95);
    click(tl, pointer, 4.4);

    // the list closes, the field holds the full value
    tl.to(list, { opacity: 0, y: -6, duration: 0.18, ease: "power2.in" }, 4.6)
      .set(values[2], { opacity: 0 }, 4.65)
      .set(full, { opacity: 1 }, 4.65)
      .set(caret, { x: end(full) }, 4.65)
      .to(pointer, { x: 292, y: 204, duration: 0.8, ease: "power2.inOut" }, 5.1)
      // back to the empty field
      .to(full, { opacity: 0, duration: 0.25 }, 6.3)
      .to(caret, { x: 0, duration: 0.25, ease: "power2.inOut" }, 6.3);

    // the caret blinks: steady for a moment after each key
    const total = tl.duration();
    const keys = [0.7, 1.7, 2.7, 4.65];
    for (let t = 0.35; t < total - 0.1; t += 0.7) {
      if (keys.some((key) => t >= key - 0.05 && t < key + 0.4)) continue;
      tl.set(caret, { opacity: 0 }, t).set(caret, { opacity: 1 }, t + 0.3);
    }
  },
} satisfies Animation;
