import { box, button, click, cursor, label, lines, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

/** the "not allowed" mark shown next to the pointer when a press is refused, its center at x, y */
const blocked = (x: number, y: number, cls: string) =>
  `<g class="${cls}">` +
  `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#d93025" stroke-width="2.4" />` +
  `<path d="M${x - 6} ${y + 6} L${x + 6} ${y - 6}" stroke="#d93025" stroke-width="2.4" stroke-linecap="round" />` +
  `</g>`;

/**
 * Modal dialog: a press opens it, the page behind is dimmed and BLOCKED (a press on it does nothing)
 * until the dialog is answered.
 */
export default {
  caption:
    "Blocks the page until answered: presses on the dimmed page behind do nothing, only the dialog reacts.",
  svg: `
    ${box(16, 14, 288, 28)}
    ${lines(28, 26, 90, 1)}
    ${box(16, 52, 138, 100)}
    ${lines(28, 68, 114, 3, 12)}
    ${box(166, 52, 138, 100)}
    ${lines(178, 68, 114, 3, 12)}
    <g class="edit">
      ${box(16, 166, 84, 36)}
      ${label(16, 166, 84, 36, "Edit")}
    </g>
    ${button(220, 166, 84, 36, "Delete", "delete")}

    <rect class="a-dim dim" x="0" y="0" width="320" height="220" />

    ${pop(
      66,
      56,
      188,
      104,
      label(66, 64, 188, 24, "Delete the file?") +
        lines(86, 96, 148, 2, 10) +
        box(112, 124, 64, 26) +
        label(112, 124, 64, 26, "Cancel", "a-label a-label-accent") +
        button(182, 124, 60, 26, "OK", "ok"),
      "dlg",
    )}

    ${blocked(80, 172, "blocked")}
    ${cursor(160, 196)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const dim = $(".dim");
    const dlg = $(".dlg");
    const mark = $(".blocked");

    gsap.set(dim, { opacity: 0 });
    gsap.set(dlg, { opacity: 0, scale: 0.9, svgOrigin: "160 108" });
    gsap.set(mark, { opacity: 0, scale: 0.4, svgOrigin: "80 172" });

    const move = { duration: 0.7, ease: "power2.inOut" };

    /** a press on the page behind: refused. The mark pops up, the dialog shakes: "answer me first" */
    const refuse = (position: gsap.Position) => {
      click(tl, pointer, position);
      tl.to(
        mark,
        { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2.5)" },
        "<0.05",
      ).to(
        dlg,
        { keyframes: { x: [0, -7, 7, -5, 5, 0] }, duration: 0.4, ease: "none" },
        "<",
      );
    };

    // 1. a press on the button opens the dialog: the page is dimmed
    tl.to(pointer, { x: 262, y: 186, ...move });
    click(tl, pointer, "+=0.1");
    tl.to(dim, { opacity: 0.4, duration: 0.25, ease: "power1.out" }, "-=0.15").to(
      dlg,
      { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(1.6)" },
      "<",
    );

    // 2. the pointer tries the page behind: nothing happens
    tl.to(pointer, { x: 58, y: 186, ...move }, "+=0.7");
    refuse("+=0.15");
    tl.to(mark, { scale: 0.8, duration: 0.12, ease: "power1.in" }, "+=0.3");
    refuse("<");
    tl.to(mark, { opacity: 0, scale: 0.4, duration: 0.2, ease: "power2.in" }, "+=0.6");

    // 3. only the dialog answers: OK closes it, the page is back
    tl.to(pointer, { x: 212, y: 138, ...move }, "<");
    click(tl, pointer, "+=0.15");
    tl.to(dlg, { opacity: 0, scale: 0.9, duration: 0.2, ease: "power2.in" }, "-=0.15")
      .to(dim, { opacity: 0, duration: 0.25, ease: "power1.in" }, "<")
      .to(pointer, { x: 160, y: 196, ...move }, "+=0.6");
  },
} satisfies Animation;
