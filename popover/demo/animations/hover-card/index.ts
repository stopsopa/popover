import { box, click, cursor, label, lines, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

/** a row of the paragraph: bars from 24 to 296 */
const row = (y: number, w = 272) => lines(24, y, w, 1);

/** the button inside of the card, in two states laid one over the other */
const BTN = { x: 170, y: 158, w: 70, h: 26 };

const card = `
  <circle class="a-soft" cx="100" cy="112" r="17" />
  <circle class="a-accent" cx="100" cy="107" r="6" />
  <path class="a-accent" d="M88.5 123 a11.5 9 0 0 1 23 0 a17 17 0 0 1 -23 0 Z" />
  <rect class="a-line-dark" x="128" y="100" width="76" height="6" rx="3" />
  <rect class="a-line" x="128" y="114" width="108" height="4" rx="2" />
  ${lines(80, 138, 160, 1)}
  ${lines(80, 150, 76, 1)}
  <g class="follow">
    ${box(BTN.x, BTN.y, BTN.w, BTN.h, "a-btn")}
    <rect class="follow-hover" x="${BTN.x}" y="${BTN.y}" width="${BTN.w}" height="${BTN.h}" rx="4" fill="#fff" opacity="0" />
    ${label(BTN.x, BTN.y, BTN.w, BTN.h, "Follow", "a-label a-label-inv")}
  </g>
  <g class="following">
    ${box(BTN.x, BTN.y, BTN.w, BTN.h, "a-soft", 'stroke="#1a73e8"')}
    ${label(BTN.x, BTN.y, BTN.w, BTN.h, "Following", "a-label a-label-accent")}
  </g>
`;

/**
 * Hover card: the pointer rests on a link -> after a delay a rich card appears next to it. Unlike a tooltip
 * the pointer can travel INTO the card (it stays open) and use what is inside. Leaving the card closes it.
 */
export default {
  caption:
    "A rich preview of a link: opens after the pointer rests on it, stays open while the pointer moves into it (it has controls), closes when the pointer leaves.",
  svg: `
    ${row(24)}
    ${row(40)}
    ${lines(24, 56, 66, 1)}
    <rect class="link-bg a-soft" x="96" y="49" width="72" height="20" rx="4" />
    <rect class="a-accent" x="102" y="55" width="60" height="6" rx="3" />
    <path class="a-stroke" d="M102 65 H162" />
    ${lines(174, 56, 122, 1)}
    ${row(72)}
    ${row(88)}
    ${row(104, 180)}
    ${row(132)}
    ${row(148)}
    ${row(164)}
    ${row(180, 150)}
    ${pop(64, 80, 192, 118, card, "card")}
    ${cursor(288, 196)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const hoverCard = $(".card");
    const linkBg = $(".link-bg");
    const followHover = $(".follow-hover");
    const follow = $(".follow");
    const following = $(".following");

    gsap.set(hoverCard, { opacity: 0, y: -6, scale: 0.96, transformOrigin: "68px 0px" });
    gsap.set([linkBg, following], { opacity: 0 });

    // the pointer rests on the link
    tl.to(pointer, { x: 134, y: 60, duration: 0.8, ease: "power2.inOut" })
      .to(linkBg, { opacity: 1, duration: 0.15 }, "-=0.15")
      // the delay, then the card
      .to(hoverCard, { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "power2.out" }, "+=0.45")
      // from the link INTO the card: it stays open
      .to(pointer, { x: 150, y: 124, duration: 0.7, ease: "power2.inOut" }, "+=0.8")
      .to(linkBg, { opacity: 0, duration: 0.15 }, "<0.15")
      // ... and uses the button inside
      .to(pointer, { x: 214, y: 178, duration: 0.55, ease: "power2.inOut" }, "+=0.35")
      .to(followHover, { opacity: 0.2, duration: 0.15 }, "-=0.15");

    click(tl, pointer, "+=0.3");

    tl.to(follow, { opacity: 0, duration: 0.15 }, "-=0.2")
      .to(following, { opacity: 1, duration: 0.15 }, "<")
      // the pointer leaves the card: it closes
      .to(pointer, { x: 288, y: 196, duration: 0.7, ease: "power2.inOut" }, "+=0.8")
      .to(hoverCard, { opacity: 0, y: -6, scale: 0.96, duration: 0.2, ease: "power2.in" }, "-=0.32");
  },
} satisfies Animation;
