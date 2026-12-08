import { box, click, cursor, lines } from "../kit.ts";
import type { Animation } from "../types.ts";

/**
 * Link popup: a press on a url written in the text of the page (not an <a>) -> the url is highlighted and
 * a small "Copy | Open link" bubble shows above it. A press on "Copy": "Copied", then the bubble is gone.
 */

// the url in the text: the box of the highlight around it
const URL = { x: 72, y: 108, w: 166, h: 20 };
/** where the pointer presses the url: the bubble is centered on it */
const PRESS = { x: 150, y: 121 };
// the bubble: 6 above the url, the look of the real one: black, white text, an icon before each of the two
const POP = { w: 164, h: 28 };
const LEFT = 78;
const X = PRESS.x - POP.w / 2;
const Y = URL.y - 6 - POP.h;
const MID = Y + POP.h / 2;

/** the icons of <link-popup>: a clipboard (24 x 24, stroked) and "open in a new tab" (14 x 14, filled) */
const CLIPBOARD =
  "M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184";
const OPEN =
  "m3 11v-8h4v-1h-0.5792-3.3097c-0.6139 0-1.1111 0.4972-1.1111 1.1111v0.4267 7.3512c0 0.614 0.4972 1.111 1.1111 1.111h7.7779c0.614 0 1.111-0.497 1.111-1.111v-3.889h-1v4h-8zm5.3-8h1.895l-5.195 5.2522 0.7478 0.7478 5.2522-5.2v1.9l1-0.0005v-3.6995h-3.6995l-0.0005 1z";

const text = (x: number, content: string, cls = "") =>
  `<text class="a-label a-label-inv ${cls}" x="${x}" y="${MID}" dominant-baseline="central">${content}</text>`;

const bubble = `
  <path d="${CLIPBOARD}" transform="translate(${X + 8} ${MID - 6.5}) scale(0.54)" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  ${text(X + 25, "Copy", "copy")}
  ${text(X + 25, "Copied", "copied")}
  <rect class="underline" x="${X + 25}" y="${MID + 6}" width="26" height="1" fill="#fff" />
  <path d="M${X + LEFT} ${Y + 7} V${Y + POP.h - 7}" stroke="#fff" />
  <path d="${OPEN}" transform="translate(${X + LEFT + 9} ${MID - 5.5}) scale(0.8)" fill="#fff" />
  ${text(X + LEFT + 25, "Open link")}
`;

export default {
  caption:
    'A press on a url, also one which is only text, shows "Copy | Open link" above it and highlights the url.',
  svg: `
    ${box(16, 12, 288, 196)}
    ${lines(28, 30, 264, 5, 14)}

    <rect class="a-line" x="28" y="${URL.y + 8}" width="36" height="4" rx="2" />
    <text class="a-label a-mono" x="${URL.x + 4}" y="${URL.y + URL.h / 2}" textLength="${URL.w - 8}" dominant-baseline="central">https://example.com/docs</text>
    <rect class="a-stroke hl" x="${URL.x}" y="${URL.y}" width="${URL.w}" height="${URL.h}" rx="3" style="stroke-width: 2" />
    <rect class="a-line" x="246" y="${URL.y + 8}" width="46" height="4" rx="2" />

    ${lines(28, 142, 264, 4, 14)}

    <g class="a-pop-g bubble">${box(X, Y, POP.w, POP.h, "a-pop-dark", 'style="fill: #000"')}${bubble}</g>
    ${cursor(282, 196)}
  `,
  play({ tl, gsap, $ }) {
    const pointer = $(".a-cursor");
    const floating = $(".bubble");
    const highlight = $(".hl");
    const copy = $(".copy");
    const copied = $(".copied");
    const underline = $(".underline");

    gsap.set(floating, { opacity: 0, y: 6 });
    gsap.set([highlight, copied, underline], { opacity: 0 });

    // a press on the url: highlighted, the bubble above it
    tl.to(pointer, { ...PRESS, duration: 0.8, ease: "power2.inOut" });
    click(tl, pointer, "+=0.15");
    tl.to(highlight, { opacity: 1, duration: 0.2 }, "-=0.15").to(
      floating,
      { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" },
      "<",
    );

    // "Copy": the url is in the clipboard, the bubble says so and closes
    tl.to(
      pointer,
      // low in its corner: the word stays readable
      { x: X + LEFT - 7, y: Y + POP.h - 5, duration: 0.6, ease: "power2.inOut" },
      "+=0.8",
    )// hover: underlined
      .to(underline, { opacity: 1, duration: 0.1 }, "-=0.15");
    click(tl, pointer, "+=0.25");
    tl.set(copy, { opacity: 0 }, "-=0.2")
      .set(copied, { opacity: 1 }, "<")
      .set(underline, { attr: { width: 37 } }, "<");

    tl.to(floating, { opacity: 0, y: 6, duration: 0.2, ease: "power2.in" }, "+=1")
      .to(highlight, { opacity: 0, duration: 0.2 }, "<")
      .to(pointer, { x: 282, y: 196, duration: 0.7, ease: "power2.inOut" }, "+=0.2");
  },
} satisfies Animation;
