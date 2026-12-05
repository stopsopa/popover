import { box, button, click, cursor, lines, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

/** the toast: top right corner of the stage, anchored to nothing */
const T = { x: 176, y: 24, w: 120, h: 38 };
/** the timeout bar inside of it */
const BAR = T.w - 20;

const toast =
  `<circle class="a-ok" cx="${T.x + 20}" cy="${T.y + 16}" r="8" />` +
  `<path d="M${T.x + 16} ${T.y + 16} l3 3 l5.5 -6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />` +
  `<text class="a-label a-label-inv" x="${T.x + 36}" y="${T.y + 16}" dominant-baseline="central">Saved</text>` +
  `<rect x="${T.x + 10}" y="${T.y + T.h - 8}" width="${BAR}" height="3" rx="1.5" fill="#fff" opacity="0.25" />` +
  `<rect class="a-ok toast-bar" x="${T.x + 10}" y="${T.y + T.h - 8}" width="${BAR}" height="3" rx="1.5" style="fill:#81c995" />`;

/**
 * Toast: an action (Save) -> a message slides in in the corner, not next to the button. The user goes on
 * working, the timeout bar runs out and the toast leaves by itself: nobody closes it.
 */
export default {
  caption:
    "A short message about the result of an action: slides in in a corner, the user goes on working, it closes by itself when its time runs out.",
  svg: `
    ${box(16, 16, 288, 188)}
    <rect class="a-line-dark" x="32" y="32" width="72" height="5" rx="2.5" />
    ${lines(32, 62, 44, 1)}
    ${box(32, 72, 256, 24)}
    ${lines(40, 82, 120, 1)}
    ${lines(32, 108, 44, 1)}
    ${box(32, 118, 256, 24, "a-box field")}
    <rect class="a-line-dark typed" x="40" y="128" width="0" height="4" rx="2" />
    ${button(32, 158, 72, 30, "Save", "save")}
    ${pop(T.x, T.y, T.w, T.h, toast, "toast", "a-pop-dark")}
    ${cursor(262, 184)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const note = $(".toast");
    const bar = $(".toast-bar");
    const field = $(".field");
    const typed = $(".typed");

    // waits outside of the stage, on the right
    gsap.set(note, { x: 150, opacity: 0 });

    tl.to(pointer, { x: 76, y: 180, duration: 0.8, ease: "power2.inOut" });
    click(tl, pointer);

    // the result of the action: in the corner, far from the button
    tl.to(
      note,
      { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.2)" },
      "-=0.15",
    )
      .addLabel("shown")
      // its time is running out from the moment it is shown
      .to(bar, { attr: { width: 0 }, duration: 3.3, ease: "none" }, "shown")
      // the user does not care about it: goes on with the form
      .to(
        pointer,
        { x: 214, y: 132, duration: 0.7, ease: "power2.inOut" },
        "shown+=0.3",
      );
    click(tl, pointer, "shown+=1.05");
    tl.to(field, { stroke: "#1a73e8", duration: 0.15 }, "shown+=1.15")
      .to(
        typed,
        { attr: { width: 96 }, duration: 1.3, ease: "steps(8)" },
        "shown+=1.5",
      )
      // time is up: leaves by itself, the pointer is nowhere near
      .to(
        note,
        { x: 150, opacity: 0, duration: 0.4, ease: "power2.in" },
        "shown+=3.3",
      )
      // back to the start
      .to(
        pointer,
        { x: 262, y: 184, duration: 0.8, ease: "power2.inOut" },
        ">0.5",
      )
      .to(typed, { opacity: 0, duration: 0.3 }, "<0.2")
      .to(field, { stroke: "#dadce0", duration: 0.3 }, "<");
  },
} satisfies Animation;
