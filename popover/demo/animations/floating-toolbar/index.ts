import { box, click, cursor, label, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

/** a line of text: bars ("words") of the given widths, 6 units apart */
const words = (x: number, y: number, widths: number[], cls = "a-line") => {
  let left = x;
  return widths
    .map((w) => {
      const rect = `<rect class="${cls}" x="${left}" y="${y}" width="${w}" height="6" rx="3" />`;
      left += w + 6;
      return rect;
    })
    .join("");
};

// the toolbar: 4 buttons 26 x 24, centered above the selection (x 95..225 -> center 160)
const TB = { x: 101, y: 89, w: 118, h: 32 };
const btnX = (i: number) => TB.x + 4 + i * 28;
const BTN_Y = TB.y + 4;

const glyph = (i: number, text: string, style: string) =>
  `<text class="a-label tb-glyph-${i}" x="${btnX(i) + 13}" y="${BTN_Y + 12}" text-anchor="middle" dominant-baseline="central" style="font-size: 13px; ${style}">${text}</text>`;

const link = (i: number) =>
  `<g transform="translate(${btnX(i) + 13} ${BTN_Y + 12}) rotate(-45)" style="fill: none; stroke: #3c4043; stroke-width: 1.5">` +
  `<rect x="-8.5" y="-3" width="9.5" height="6" rx="3" /><rect x="-1" y="-3" width="9.5" height="6" rx="3" />` +
  `</g>`;

/**
 * Floating toolbar: the pointer selects a part of the text -> a row of buttons appears right at the selection.
 * Each button has its tooltip, a press acts on the selection. A press elsewhere: selection and toolbar are gone.
 */
export default {
  caption:
    "A row of buttons which appears at the selection (not fixed at the top of the page), each with its tooltip, gone with the selection.",
  svg: `
    ${box(20, 14, 280, 186)}
    <rect class="a-soft sel" x="95" y="128" width="0" height="18" rx="2" style="fill: #c9dcfb" />
    ${words(40, 34, [70, 40, 58, 54])}
    ${words(40, 54, [44, 62, 36, 80])}
    ${words(40, 74, [58, 34, 76, 54])}
    ${words(40, 94, [36, 66, 48, 72])}
    ${words(40, 114, [62, 50, 38, 72])}
    ${words(40, 134, [52])}
    ${words(98, 134, [40, 34, 38], "a-line picked")}
    ${words(228, 134, [52])}
    ${words(40, 154, [48, 72, 36, 66])}
    ${words(40, 174, [60, 44, 40])}
    ${pop(
      TB.x,
      TB.y,
      TB.w,
      TB.h,
      `<rect class="a-soft tb-hover" x="${btnX(0)}" y="${BTN_Y}" width="26" height="24" rx="3" style="fill: #d2e3fc" />` +
        glyph(0, "B", "font-weight: 700") +
        glyph(1, "I", "font-style: italic; font-family: Georgia, serif") +
        glyph(2, "U", "text-decoration: underline") +
        link(3),
      "toolbar",
    )}
    ${pop(98, 63, 40, 20, label(98, 63, 40, 20, "Bold", "a-label a-label-inv"), "tip", "a-pop-dark")}
    ${cursor(262, 186)}
  `,
  play({ tl, gsap, $, $$ }) {
    const pointer = $(".a-cursor");
    const sel = $(".sel");
    const toolbar = $(".toolbar");
    const hover = $(".tb-hover");
    const tip = $(".tip");
    const picked = $$(".picked");
    const bold = $(".tb-glyph-0");

    gsap.set(toolbar, { opacity: 0, y: 6, scale: 0.9, svgOrigin: "160 121" });
    gsap.set(tip, { opacity: 0, y: 4 });
    gsap.set(hover, { opacity: 0 });

    // the drag: the selection grows with the pointer
    tl.to(pointer, { x: 95, y: 138, duration: 0.8, ease: "power2.inOut" });
    click(tl, pointer, "+=0.1");
    tl.to(pointer, { x: 225, duration: 0.9, ease: "power1.inOut" }, "-=0.1")
      .to(sel, { attr: { width: 130 }, duration: 0.9, ease: "power1.inOut" }, "<")
      // released: the toolbar shows above the selection
      .to(toolbar, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "back.out(1.6)" }, "+=0.2")
      // up to the first button, its tooltip
      .to(pointer, { x: 118, y: 108, duration: 0.6, ease: "power2.inOut" }, "+=0.5")
      .to(hover, { opacity: 1, duration: 0.15 }, "-=0.15")
      .to(tip, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, "+=0.3");

    // the press: the selected text turns bold
    click(tl, pointer, "+=0.5");
    tl.to(
      picked,
      { attr: { y: 132.5, height: 9, rx: 4 }, fill: "#5f6368", duration: 0.25, ease: "power2.out" },
      "-=0.2",
    )
      .to(bold, { fill: "#1a73e8", duration: 0.2 }, "<")
      // away: a press elsewhere closes the toolbar, the selection is gone
      .to(pointer, { x: 250, y: 172, duration: 0.7, ease: "power2.inOut" }, "+=0.55")
      .to(tip, { opacity: 0, y: 4, duration: 0.15, ease: "power2.in" }, "<0.1");
    click(tl, pointer, "+=0.1");
    tl.to(toolbar, { opacity: 0, y: 6, scale: 0.9, duration: 0.2, ease: "power2.in" }, "-=0.25")
      .to(sel, { opacity: 0, duration: 0.2 }, "<")
      // back to the initial state
      .to(pointer, { x: 262, y: 186, duration: 0.5, ease: "power2.inOut" }, "+=0.5")
      .to(picked, { attr: { y: 134, height: 6, rx: 3 }, fill: "#dadce0", duration: 0.4 }, "<");
  },
} satisfies Animation;
