import { box, click, cursor, lines, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

// the narrow page
const PX = 80;
const PY = 10;
const PW = 160;
const PH = 200;
const BAR = 40;

// the ☰ button, its centre
const BX = PX + 8;
const BY = PY + 7;
const BW = 34;
const BH = 26;
const CX = BX + BW / 2;
const CY = BY + BH / 2;
const GAP = 7;

// the navigation
const NX = PX + 4;
const NY = PY + BAR + 4;
const NW = PW - 8;
const ROW = 25;
const LINKS = ["Home", "Docs", "Blog", "About"];
const NH = LINKS.length * ROW + 8;

const bar = (dy: number, cls: string) =>
  `<line class="${cls}" x1="${CX - 9}" y1="${CY + dy}" x2="${CX + 9}" y2="${CY + dy}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" />`;

const link = (text: string, i: number) =>
  `<text class="a-label${i === 0 ? " a-label-accent" : ""}" x="${NX + 16}" y="${NY + 4 + i * ROW + ROW / 2}" dominant-baseline="central">${text}</text>` +
  (i > 0
    ? `<line class="a-stroke-muted" x1="${NX + 10}" y1="${NY + 4 + i * ROW}" x2="${NX + NW - 10}" y2="${NY + 4 + i * ROW}" opacity="0.35" />`
    : "");

/**
 * Hamburger menu: a press on ☰ -> the lines morph into ×, the navigation of the site opens under the bar,
 * over the content. A press on × -> the navigation closes, × morphs back into ☰.
 */
export default {
  caption:
    "The ☰ button opens the navigation of the site and turns into ×: the icon shows the state, the same button closes it.",
  svg: `
    <defs>
      <clipPath id="hamburger-menu-clip">
        <rect x="${PX - 6}" y="${PY + BAR + 1}" width="${PW + 12}" height="${PH}" />
      </clipPath>
    </defs>
    <rect class="a-box" x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="8" />
    <g class="content">
      ${lines(PX + 14, PY + BAR + 18, PW - 28, 3, 11)}
      ${box(PX + 14, PY + BAR + 58, PW - 28, 46, "a-soft")}
      ${lines(PX + 14, PY + BAR + 120, PW - 28, 3, 11)}
    </g>
    <g clip-path="url(#hamburger-menu-clip)">
      ${pop(NX, NY, NW, NH, LINKS.map(link).join(""), "nav")}
    </g>
    <line class="a-stroke-muted" x1="${PX}" y1="${PY + BAR}" x2="${PX + PW}" y2="${PY + BAR}" opacity="0.6" />
    <rect class="a-line-dark" x="${PX + PW - 62}" y="${CY - 3}" width="48" height="6" rx="3" />
    <g class="burger">
      ${box(BX, BY, BW, BH, "a-btn")}
      ${bar(-GAP, "l-top")}
      ${bar(0, "l-mid")}
      ${bar(GAP, "l-bot")}
    </g>
    ${cursor(282, 196)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const nav = $(".nav");
    const content = $(".content");
    const top = $(".l-top");
    const mid = $(".l-mid");
    const bot = $(".l-bot");

    gsap.set([top, mid, bot], { transformOrigin: "50% 50%" });
    gsap.set(nav, { y: -(NH + 12) });

    const press = { x: CX + 13, y: CY + 10 };
    const morph = { duration: 0.4, ease: "power2.inOut" };

    tl.to(pointer, { ...press, duration: 0.9, ease: "power2.inOut" });

    // press 1: ☰ -> ×, the navigation slides out from under the bar
    click(tl, pointer, "+=0.25");
    tl.addLabel("open", "-=0.2")
      .to(top, { y: GAP, rotation: 45, ...morph }, "open")
      .to(bot, { y: -GAP, rotation: -45, ...morph }, "open")
      .to(mid, { opacity: 0, scaleX: 0.2, duration: 0.2, ease: "power1.in" }, "open")
      .to(nav, { y: 0, duration: 0.45, ease: "power3.out" }, "open")
      .to(content, { opacity: 0.45, duration: 0.45 }, "open");

    // press 2 on the same button: × -> ☰, the navigation goes back
    click(tl, pointer, "+=1.6");
    tl.addLabel("close", "-=0.2")
      .to(top, { y: 0, rotation: 0, ...morph }, "close")
      .to(bot, { y: 0, rotation: 0, ...morph }, "close")
      .to(mid, { opacity: 1, scaleX: 1, duration: 0.2, ease: "power1.out" }, "close+=0.2")
      .to(nav, { y: -(NH + 12), duration: 0.35, ease: "power2.in" }, "close")
      .to(content, { opacity: 1, duration: 0.35 }, "close");

    tl.to(pointer, { x: 282, y: 196, duration: 0.9, ease: "power2.inOut" }, "+=0.7");
  },
} satisfies Animation;
