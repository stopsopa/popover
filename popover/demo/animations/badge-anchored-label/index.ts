import { box, click, cursor, label, lines } from "../kit.ts";
import type { Animation } from "../types.ts";

/**
 * Badge / anchored label: nothing opens, nothing closes. The badge is always there, tied to the top right
 * corner of its element: the element is dragged -> the badge goes with it, the element is resized (its corner
 * moves) -> the badge stays on the corner.
 */

// the element in its initial state
const X = 40;
const Y = 110;
const W = 100;
const H = 64;
// the badge: a pill centered on the top right corner
const BW = 24;
const BH = 18;
// the drag: where the element is carried to (offset)
const DX = 136;
const DY = -68;
// the resize: how much the element grows
const GW = 68;
const GH = 28;

// x of the top right corner
const CX = X + W;

const BLUE = "#1a73e8";
const GREY = "#dadce0";

export default {
  caption:
    "A label tied to a corner of an element: always visible, it follows the element when it moves or changes size.",
  svg: `
    <g class="card">
      ${box(X, Y, W, H, "a-box card-box")}
      <circle class="a-soft" cx="${X + 22}" cy="${Y + 24}" r="12" />
      ${lines(X + 42, Y + 16, 34, 2)}
      ${lines(X + 12, Y + 46, 60, 1)}
    </g>
    <line class="a-stroke a-dashed tie" x1="${X + W}" y1="${Y}" x2="${X + W}" y2="${Y}" />
    <circle class="a-accent dot" cx="${X + W}" cy="${Y}" r="3" />
    <g class="badge">
      <rect class="a-danger" x="${X + W - BW / 2}" y="${Y - BH / 2}" width="${BW}" height="${BH}" rx="${BH / 2}" stroke="#fff" stroke-width="1.5" />
      ${label(X + W - BW / 2, Y - BH / 2, BW, BH, "3", "a-label a-label-inv")}
    </g>
    ${cursor(296, 204)}
  `,
  play({ tl, $ }) {
    const pointer = $(".a-cursor");
    const card = $(".card");
    const rect = $(".card-box");
    const dot = $(".dot");
    const badge = $(".badge");
    const tie = $(".tie");

    const move = { duration: 0.85, ease: "power2.inOut" };
    // the tie (dashed line corner -> badge) gets the same tweens: x1 y1 with the corner, x2 y2 with the badge,
    // so it is seen only while the badge is behind.
    // the badge: a moment later, swings a bit behind and past the corner, settles exactly on it
    const follow = { duration: 0.85, ease: "back.inOut(1.2)" };
    const lag = "<0.07";

    // where the pointer holds the element (offset from its top left corner)
    const gx = X + 50;
    const gy = Y + 40;

    // ---- drag: the element goes away, the badge with it
    tl.to(pointer, { x: gx, y: gy, duration: 0.7, ease: "power2.inOut" });
    click(tl, pointer, "+=0.1");
    tl.to(rect, { stroke: BLUE, duration: 0.15 }, "<");

    tl.to(pointer, { x: gx + DX, y: gy + DY, ...move }, "+=0.05")
      .to([card, dot], { x: DX, y: DY, ...move }, "<")
      .to(tie, { attr: { x1: CX + DX, y1: Y + DY }, ...move }, "<")
      .to(badge, { x: DX, y: DY, ...follow }, lag)
      .to(tie, { attr: { x2: CX + DX, y2: Y + DY }, ...follow }, "<");

    // ---- and back
    tl.to(pointer, { x: gx, y: gy, ...move }, "+=0.45")
      .to([card, dot], { x: 0, y: 0, ...move }, "<")
      .to(tie, { attr: { x1: CX, y1: Y }, ...move }, "<")
      .to(badge, { x: 0, y: 0, ...follow }, lag)
      .to(tie, { attr: { x2: CX, y2: Y }, ...follow }, "<")
      .to(rect, { stroke: GREY, duration: 0.15 }, "+=0.05");

    // ---- resize: the corner moves, the badge stays on the corner
    tl.to(
      pointer,
      { x: X + W - 1, y: Y + H - 1, duration: 0.4, ease: "power2.inOut" },
      "+=0.15",
    );
    click(tl, pointer, "+=0.05");
    tl.to(rect, { stroke: BLUE, duration: 0.15 }, "<");

    const size = { duration: 0.6, ease: "power2.inOut" };
    const followSize = { duration: 0.6, ease: "back.inOut(1.2)" };

    tl.to(pointer, { x: X + W + GW - 1, y: Y + H + GH - 1, ...size }, "+=0.05")
      .to(rect, { attr: { width: W + GW, height: H + GH }, ...size }, "<")
      .to(dot, { x: GW, ...size }, "<")
      .to(tie, { attr: { x1: CX + GW }, ...size }, "<")
      .to(badge, { x: GW, ...followSize }, lag)
      .to(tie, { attr: { x2: CX + GW }, ...followSize }, "<");

    tl.to(pointer, { x: X + W - 1, y: Y + H - 1, ...size }, "+=0.55")
      .to(rect, { attr: { width: W, height: H }, ...size }, "<")
      .to(dot, { x: 0, ...size }, "<")
      .to(tie, { attr: { x1: CX }, ...size }, "<")
      .to(badge, { x: 0, ...followSize }, lag)
      .to(tie, { attr: { x2: CX }, ...followSize }, "<")
      .to(rect, { stroke: GREY, duration: 0.15 }, "+=0.05");

    tl.to(
      pointer,
      { x: 296, y: 204, duration: 0.7, ease: "power2.inOut" },
      "+=0.1",
    );
  },
} satisfies Animation;
