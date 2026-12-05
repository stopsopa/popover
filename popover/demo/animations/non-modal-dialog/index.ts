import { box, button, click, cursor, label, lines, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

/** a row of the page: a card with a control on the left (added separately) and bars of text */
const row = (y: number) => `${box(12, y, 296, 38)}${lines(62, y + 12, 110, 2)}`;

/** a checkbox 18 x 18 at x, y: the checked state is the group .{cls}, hidden at the start */
const checkbox = (x: number, y: number, cls: string) =>
  `<rect class="a-box" x="${x}" y="${y}" width="18" height="18" rx="3" style="stroke: #9aa0a6; stroke-width: 1.4" />` +
  `<g class="${cls}">` +
  `<rect class="a-accent" x="${x}" y="${y}" width="18" height="18" rx="3" />` +
  `<path class="a-stroke" style="stroke: #fff; stroke-width: 2" d="M${x + 4} ${y + 9.5} l3.5 3.5 l6.5 -7" />` +
  `</g>`;

/** a switch 32 x 18 at x, y: off */
const toggle = (x: number, y: number) =>
  `<rect class="a-line sw-track" x="${x}" y="${y}" width="32" height="18" rx="9" />` +
  `<circle class="sw-knob" cx="${x + 9}" cy="${y + 9}" r="6.5" fill="#fff" />`;

/**
 * Non-modal dialog: the panel is open and the page behind keeps working (no dimming, the controls of the
 * page react to presses), presses outside do not close it: only its own × does.
 */
export default {
  caption:
    "A panel which stays open while you work with the page behind it: no dimming, no light dismiss, closed only with its own ×.",
  svg: `
    ${row(12)}
    ${row(58)}
    ${row(104)}
    ${checkbox(24, 22, "check-1")}
    ${checkbox(24, 68, "check-2")}
    ${toggle(20, 114)}
    ${button(12, 164, 84, 36, "Open", "open")}
    ${pop(
      190,
      20,
      118,
      188,
      `<rect class="a-soft close-bg" x="280" y="27" width="22" height="22" rx="4" />` +
        `<path class="a-stroke-muted" style="stroke: #3c4043; stroke-width: 1.6" d="M286 33 l10 10 M296 33 l-10 10" />` +
        label(200, 27, 40, 22, "Panel") +
        `<path class="a-stroke-muted" style="stroke: #dadce0" d="M191 56 h116" />` +
        lines(202, 72, 94, 3, 12) +
        box(202, 118, 94, 30, "a-soft") +
        lines(202, 164, 94, 2, 12),
      "panel",
    )}
    ${cursor(150, 196)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const panel = $(".panel");
    const checks = [$(".check-1"), $(".check-2")];
    const track = $(".sw-track");
    const knob = $(".sw-knob");
    const closeBg = $(".close-bg");

    gsap.set(panel, { opacity: 0, x: 36 });
    gsap.set(checks, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" });
    gsap.set(closeBg, { opacity: 0 });

    const move = { duration: 0.6, ease: "power2.inOut" };
    const check = { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)" };

    // a press of the button opens the panel: it slides in, the page is not dimmed
    tl.to(pointer, { x: 56, y: 184, ...move });
    click(tl, pointer, "+=0.1");
    tl.to(panel, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, "<0.1");

    // the page behind still works: every press lands on it, and the panel stays
    tl.to(pointer, { x: 34, y: 33, ...move }, "+=0.4");
    click(tl, pointer, "+=0.05");
    tl.to(checks[0], check, "<0.1");

    tl.to(pointer, { x: 34, y: 79, duration: 0.4, ease: "power2.inOut" }, "+=0.35");
    click(tl, pointer, "+=0.05");
    tl.to(checks[1], check, "<0.1");

    tl.to(pointer, { x: 37, y: 125, duration: 0.4, ease: "power2.inOut" }, "+=0.35");
    click(tl, pointer, "+=0.05");
    tl.to(knob, { attr: { cx: 43 }, duration: 0.2, ease: "power2.out" }, "<0.1")
      .to(track, { fill: "#1a73e8", duration: 0.2 }, "<");

    // only the × of the panel closes it
    tl.to(pointer, { x: 292, y: 39, duration: 0.8, ease: "power2.inOut" }, "+=0.45")
      .to(closeBg, { opacity: 1, duration: 0.15 }, ">-0.15");
    click(tl, pointer, "+=0.25");
    tl.to(panel, { opacity: 0, x: 36, duration: 0.25, ease: "power2.in" }, "<0.1");

    // back to the start: the pointer returns, the page is reset
    tl.to(pointer, { x: 150, y: 196, duration: 0.7, ease: "power2.inOut" }, "+=0.3")
      .to(checks, { opacity: 0, scale: 0.4, duration: 0.2 }, "<0.3")
      .to(knob, { attr: { cx: 29 }, duration: 0.2 }, "<")
      .to(track, { fill: "#dadce0", duration: 0.2 }, "<");
  },
} satisfies Animation;
