import { box, click, cursor, label, lines } from "../kit.ts";
import type { Animation } from "../types.ts";

/** the "?" button: centre and radius */
const QX = 262;
const QY = 150;
const QR = 13;

/** where the pointer rests / presses "somewhere else" */
const AWAY = { x: 96, y: 196 };

/** the help bubble: a-pop box with a tail pointing at the "?" (one path, so the border runs around both) */
const bubble =
  `<g class="a-pop-g tip">` +
  `<path class="a-pop" d="M142 58 H284 a4 4 0 0 1 4 4 V118 a4 4 0 0 1 -4 4 H269 l-7 8 l-7 -8 H142 a4 4 0 0 1 -4 -4 V62 a4 4 0 0 1 4 -4 Z" />` +
  lines(152, 74, 122, 3, 14, "a-line-dark") +
  `</g>`;

/**
 * Toggletip: the pointer rests on the "?" -> nothing (hover is not enough, unlike a tooltip).
 * A press opens the help bubble, it stays when the pointer leaves, a press elsewhere closes it.
 */
export default {
  caption:
    "Help text behind a small button: hover alone does nothing, a press opens it, it stays until a press elsewhere.",
  svg: `
    <rect class="a-line-dark" x="40" y="120" width="72" height="4" rx="2" />
    ${box(40, 132, 196, 36)}
    <rect class="a-line" x="52" y="148" width="96" height="4" rx="2" />
    <circle class="a-soft halo" cx="${QX}" cy="${QY}" r="${QR + 6}" />
    <circle class="a-stroke ring" cx="${QX}" cy="${QY}" r="${QR + 3.5}" />
    <circle class="a-btn" cx="${QX}" cy="${QY}" r="${QR}" />
    ${label(QX - QR, QY - QR, QR * 2, QR * 2, "?", "a-label a-label-inv")}
    ${bubble}
    ${cursor(AWAY.x, AWAY.y)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const tip = $(".tip");
    const halo = $(".halo");
    const ring = $(".ring");

    const origin = `${QX} ${QY - QR - 7}`;

    gsap.set(tip, { opacity: 0, scale: 0.85, svgOrigin: origin });
    gsap.set([halo, ring], { opacity: 0 });

    // the pointer comes to rest on the "?": hovered, and nothing opens
    tl.to(pointer, { x: QX + 3, y: QY + 3, duration: 0.8, ease: "power2.inOut" })
      .to(halo, { opacity: 1, duration: 0.2 }, "-=0.2");

    // the press opens it
    click(tl, pointer, "+=1.1");
    tl.to(
      tip,
      { opacity: 1, scale: 1, svgOrigin: origin, duration: 0.25, ease: "back.out(1.6)" },
      "<0.1",
    ).to(ring, { opacity: 1, duration: 0.2 }, "<");

    // the pointer leaves: it stays open
    tl.to(pointer, { ...AWAY, duration: 0.8, ease: "power2.inOut" }, "+=0.6")
      .to(halo, { opacity: 0, duration: 0.2 }, "<0.15");

    // a press somewhere else (light dismiss) closes it
    click(tl, pointer, "+=1.1");
    tl.to(
      tip,
      { opacity: 0, scale: 0.85, svgOrigin: origin, duration: 0.18, ease: "power2.in" },
      "<0.1",
    )
      .to(ring, { opacity: 0, duration: 0.18 }, "<")
      .to({}, { duration: 0.3 });
  },
} satisfies Animation;
