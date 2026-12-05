import { button, click, cursor, label, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

/**
 * Tooltip: the pointer rests on a control -> a short label appears, the pointer leaves -> it is gone.
 * A press is not needed and does not change anything.
 */
export default {
  caption:
    "A short label of a control: shown while the pointer (or keyboard focus) rests on it, gone when it leaves.",
  svg: `
    ${button(52, 124, 64, 40, "B", "b")}
    ${button(128, 124, 64, 40, "I", "i")}
    ${button(204, 124, 64, 40, "U", "u")}
    ${pop(50, 82, 68, 30, label(50, 82, 68, 30, "Bold", "a-label a-label-inv"), "tip-b", "a-pop-dark")}
    ${pop(122, 82, 76, 30, label(122, 82, 76, 30, "Italic", "a-label a-label-inv"), "tip-i", "a-pop-dark")}
    ${cursor(280, 200)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const tips = [$(".tip-b"), $(".tip-i")];

    gsap.set(tips, { opacity: 0, y: 6 });

    const show = { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" };
    const hide = { opacity: 0, y: 6, duration: 0.15, ease: "power2.in" };

    tl.to(pointer, { x: 88, y: 148, duration: 0.8, ease: "power2.inOut" })
      // the delay before a tooltip shows
      .to(tips[0], show, "+=0.35")
      // the neighbour: no delay once one is shown
      .to(pointer, { x: 164, y: 148, duration: 0.5, ease: "power2.inOut" }, "+=0.9")
      .to(tips[0], hide, "<0.2")
      .to(tips[1], show, "<0.1");

    // a press changes nothing: it is not what opens a tooltip
    click(tl, pointer, "+=0.6");

    tl.to(pointer, { x: 280, y: 200, duration: 0.8, ease: "power2.inOut" }, "+=0.5")
      .to(tips[1], hide, "<0.3");
  },
} satisfies Animation;
