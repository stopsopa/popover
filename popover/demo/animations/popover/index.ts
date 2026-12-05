import { box, button, click, cursor, lines, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

/**
 * Popover: a press on a button opens a panel attached to that button (below it, left edges aligned),
 * over the page, which stays as it is (not dimmed, not blocked). The panel holds real content: a heading,
 * text, a control which can be used. A press anywhere outside of it closes it (light dismiss).
 */

// the invoker and the panel: the same left edge, a small gap between them
const X = 32;
const BTN = { y: 52, w: 84, h: 30 };
const PANEL = { y: 90, w: 164, h: 106 };

const panel = `
  <rect class="a-soft" x="${X + 1}" y="${PANEL.y + 1}" width="${PANEL.w - 2}" height="24" rx="3" />
  <text class="a-label a-label-accent" x="${X + 12}" y="${PANEL.y + 13}" dominant-baseline="central">Filters</text>
  ${lines(X + 12, PANEL.y + 36, PANEL.w - 24, 2, 10)}
  <rect class="a-line-dark" x="${X + 12}" y="${PANEL.y + 66}" width="70" height="4" rx="2" />
  <rect class="tg-track" x="${X + 122}" y="${PANEL.y + 60}" width="30" height="16" rx="8" style="fill: #dadce0" />
  <circle class="tg-knob" cx="${X + 130}" cy="${PANEL.y + 68}" r="6" fill="#fff" />
  <rect class="a-line" x="${X + 12}" y="${PANEL.y + 88}" width="50" height="4" rx="2" />
`;

export default {
  caption:
    "A press opens a panel with any content, attached to the button which opened it; the page is not blocked, a press outside closes it.",
  svg: `
    ${box(16, 12, 288, 28)}
    <circle class="a-line-dark" cx="32" cy="26" r="6" />
    <rect class="a-line" x="46" y="24" width="70" height="4" rx="2" />
    <rect class="a-line" x="250" y="24" width="40" height="4" rx="2" />

    ${button(X, BTN.y, BTN.w, BTN.h, "Filters", "invoker")}
    ${box(126, BTN.y, 60, BTN.h)}
    <rect class="a-line" x="138" y="${BTN.y + 13}" width="36" height="4" rx="2" />
    ${box(196, BTN.y, 60, BTN.h)}
    <rect class="a-line" x="208" y="${BTN.y + 13}" width="36" height="4" rx="2" />

    ${box(16, 98, 288, 110)}
    ${lines(28, 112, 264, 8, 12)}

    <rect class="a-stroke ring" x="${X - 3}" y="${BTN.y - 3}" width="${BTN.w + 6}" height="${BTN.h + 6}" rx="6" />
    ${pop(X, PANEL.y, PANEL.w, PANEL.h, panel, "panel")}
    <line class="a-stroke a-dashed guide" x1="${X}" y1="44" x2="${X}" y2="204" />
    ${cursor(282, 196)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const floating = $(".panel");
    const ring = $(".ring");
    const guide = $(".guide");

    gsap.set(floating, { opacity: 0, scale: 0.9, svgOrigin: `${X} ${PANEL.y}` });
    gsap.set([ring, guide], { opacity: 0 });

    // to the button, a press: the panel grows out of the corner it shares with the button
    tl.to(pointer, { x: 78, y: 70, duration: 0.8, ease: "power2.inOut" });
    click(tl, pointer, "+=0.15");
    tl.to(floating, { opacity: 1, scale: 1, duration: 0.25, ease: "power2.out" }, "-=0.15")
      .to(ring, { opacity: 1, duration: 0.2 }, "<")
      // the relation: the same left edge
      .to(guide, { opacity: 1, duration: 0.3 }, "<0.1")
      .to(guide, { opacity: 0, duration: 0.4 }, "+=1");

    // the content is real: a control inside can be used
    tl.to(pointer, { x: X + 138, y: PANEL.y + 70, duration: 0.6, ease: "power2.inOut" }, "-=0.3");
    click(tl, pointer, "+=0.1");
    tl.to(".tg-knob", { attr: { cx: X + 144 }, duration: 0.2, ease: "power2.out" }, "-=0.2")
      .to(".tg-track", { fill: "#1a73e8", duration: 0.2 }, "<");

    // a press on the page, outside of the panel: closed
    tl.to(pointer, { x: 250, y: 150, duration: 0.7, ease: "power2.inOut" }, "+=0.6");
    click(tl, pointer, "+=0.15");
    tl.to(floating, { opacity: 0, scale: 0.9, duration: 0.2, ease: "power2.in" }, "-=0.2")
      .to(ring, { opacity: 0, duration: 0.2 }, "<")
      .to(pointer, { x: 282, y: 196, duration: 0.6, ease: "power2.inOut" }, "+=0.5");
  },
} satisfies Animation;
