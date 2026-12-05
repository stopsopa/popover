import { box, button, click, cursor, label, lines, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

const SLUG = "coach-mark";

/** size of the bubble, its content is drawn in local coordinates (0 0 = its top left corner) */
const W = 150;
const H = 66;

/** the "Next" / "Done" button of the bubble (local) */
const NEXT = { x: 94, y: 38, w: 46, h: 20 };

type Step = {
  /** the highlighted part of the page (the hole in the dim layer) */
  hole: { x: number; y: number; width: number; height: number };
  /** top left corner of the bubble */
  at: { x: number; y: number };
  title: string;
  /** the little arrow of the bubble pointing at the highlighted part: its tip (local) and rotation */
  arrow: { x: number; y: number; rotate: number };
};

const steps: Step[] = [
  // the "New" button of the top bar, bubble below it
  {
    hole: { x: 252, y: 10, width: 58, height: 26 },
    at: { x: 156, y: 46 },
    title: "Create an item",
    arrow: { x: 125, y: 0, rotate: 0 },
  },
  // an item of the sidebar, bubble on its right
  {
    hole: { x: 11, y: 81, width: 70, height: 24 },
    at: { x: 91, y: 60 },
    title: "Your projects",
    arrow: { x: 0, y: 33, rotate: -90 },
  },
  // the chart in the content, bubble above it
  {
    hole: { x: 95, y: 127, width: 212, height: 80 },
    at: { x: 126, y: 51 },
    title: "Weekly stats",
    arrow: { x: 75, y: H, rotate: 180 },
  },
];

const rectAttrs = ({ x, y, width, height }: Step["hole"]) =>
  `x="${x}" y="${y}" width="${width}" height="${height}"`;

/** where the pointer presses the button of the bubble in the given step */
const press = ({ at }: Step) => ({
  x: at.x + NEXT.x + NEXT.w / 2,
  y: at.y + NEXT.y + NEXT.h / 2 + 2,
});

const sidebarItem = (y: number, active = false) =>
  (active ? box(14, y, 64, 18, "a-soft") : "") +
  `<rect class="${active ? "a-accent" : "a-line-dark"}" x="19" y="${y + 5}" width="8" height="8" rx="2" />` +
  `<rect class="${active ? "a-line-dark" : "a-line"}" x="32" y="${y + 7}" width="${active ? 38 : 32}" height="4" rx="2" />`;

const chartBars = [20, 36, 28, 46, 38, 30]
  .map(
    (h, i) =>
      `<rect class="a-accent" x="${112 + i * 31}" y="${198 - h}" width="18" height="${h}" rx="2" opacity="0.75" />`,
  )
  .join("");

/** the arrow of the bubble: drawn pointing up, its tip at 0 0, covers the border of the bubble under it */
const arrow = ({ arrow: a }: Step, i: number) =>
  `<g class="arrow arrow-${i}" transform="translate(${a.x} ${a.y}) rotate(${a.rotate})">` +
  `<path d="M-7 1.2 L0 -7 L7 1.2 Z" fill="#fff" />` +
  `<path class="a-stroke" style="stroke-width: 1.2" d="M-7 0 L0 -7 L7 0" />` +
  `</g>`;

const bubbleContent =
  steps
    .map(
      (step, i) =>
        `<text class="a-label a-label-muted a-label-small step step-${i}" x="12" y="14" dominant-baseline="central">${i + 1} / ${steps.length}</text>` +
        `<text class="a-label step step-${i}" x="12" y="28" dominant-baseline="central">${step.title}</text>`,
    )
    .join("") +
  box(NEXT.x, NEXT.y, NEXT.w, NEXT.h, "a-btn") +
  label(NEXT.x, NEXT.y, NEXT.w, NEXT.h, "Next", "a-label a-label-inv next") +
  label(NEXT.x, NEXT.y, NEXT.w, NEXT.h, "Done", "a-label a-label-inv done") +
  // progress dots
  steps
    .map(
      (_, i) =>
        `<circle class="a-line" cx="${15 + i * 10}" cy="48" r="3" />` +
        `<circle class="a-accent step step-${i}" cx="${15 + i * 10}" cy="48" r="3" />`,
    )
    .join("");

/**
 * Coach mark / product tour: the page is dimmed except one part, a bubble with an arrow explains it.
 * "Next" does not close it: the spotlight and the bubble walk to the next part of the UI, 1 / 3 -> 3 / 3.
 * Nobody pressed the explained elements: the tour picks them.
 */
export default {
  caption:
    "A tour: the spotlight and the bubble walk from one part of the UI to the next, the user only presses Next.",
  svg: `
    <defs>
      <mask id="${SLUG}-mask">
        <rect x="0" y="0" width="320" height="220" fill="#fff" />
        <rect class="hole" ${rectAttrs(steps[0].hole)} rx="5" fill="#000" />
      </mask>
    </defs>

    ${box(8, 8, 304, 30)}
    <circle class="a-accent" cx="23" cy="23" r="6" />
    <rect class="a-line-dark" x="35" y="21" width="34" height="4" rx="2" />
    <rect class="a-soft" x="104" y="15" width="112" height="16" rx="8" />
    ${button(256, 13, 50, 20, "New")}

    ${box(8, 44, 76, 168)}
    ${sidebarItem(54)}
    ${sidebarItem(84, true)}
    ${sidebarItem(114)}
    ${sidebarItem(144)}

    ${box(90, 44, 222, 168)}
    <rect class="a-line-dark" x="100" y="56" width="70" height="4" rx="2" />
    ${lines(100, 70, 190, 2)}
    ${box(98, 92, 98, 28)}
    ${lines(106, 101, 60, 2, 8)}
    ${box(206, 92, 98, 28)}
    ${lines(214, 101, 60, 2, 8)}
    ${box(98, 130, 206, 74)}
    <rect class="a-line-dark" x="108" y="140" width="56" height="4" rx="2" />
    ${chartBars}

    <g class="tour">
      <rect class="a-dim" x="0" y="0" width="320" height="220" style="opacity: 0.55" mask="url(#${SLUG}-mask)" />
      <rect class="a-stroke ring" ${rectAttrs(steps[0].hole)} rx="5" />
    </g>

    <g class="bubble" transform="translate(${steps[0].at.x} ${steps[0].at.y})">
      ${pop(0, 0, W, H, steps.map(arrow).join("") + bubbleContent)}
    </g>

    ${cursor(296, 196)}
  `,
  play({ tl, gsap, $, $$ }) {
    const pointer = $(".a-cursor");
    const tour = $(".tour");
    const bubble = $(".bubble");
    const spot = [$(".hole"), $(".ring")];
    const content = steps.map((_, i) => [
      ...$$(`.step-${i}`),
      $(`.arrow-${i}`),
    ]);
    const next = $(".next");
    const done = $(".done");

    gsap.set([tour, bubble, done, ...content.slice(1).flat()], { opacity: 0 });
    gsap.set(bubble, { y: steps[0].at.y + 6 });

    const move = { duration: 0.6, ease: "power2.inOut" };

    /** the tour walks to the next element: the spotlight and the bubble travel, the content is swapped */
    const walk = (to: number) => {
      const step = steps[to];
      tl.addLabel(`walk-${to}`, "+=0.1")
        .to(spot, { attr: step.hole, ...move }, `walk-${to}`)
        .to(bubble, { ...step.at, ...move }, `walk-${to}`)
        .to(content[to - 1], { opacity: 0, duration: 0.2 }, `walk-${to}`)
        .to(content[to], { opacity: 1, duration: 0.25 }, `walk-${to}+=0.3`);
      if (to === steps.length - 1) {
        tl.to(next, { opacity: 0, duration: 0.2 }, `walk-${to}`).to(
          done,
          { opacity: 1, duration: 0.25 },
          `walk-${to}+=0.3`,
        );
      }
    };

    // the tour starts by itself: nobody pressed the highlighted element
    tl.to(tour, { opacity: 1, duration: 0.35, ease: "power1.out" }, 0.3)
      .to(
        bubble,
        { opacity: 1, y: steps[0].at.y, duration: 0.3, ease: "power2.out" },
        "<0.15",
      )
      .to(
        pointer,
        { ...press(steps[0]), duration: 0.7, ease: "power2.inOut" },
        "+=0.4",
      );

    click(tl, pointer, "+=0.15");
    walk(1);
    tl.to(
      pointer,
      { ...press(steps[1]), duration: 0.5, ease: "power2.inOut" },
      "+=0.35",
    );

    click(tl, pointer, "+=0.15");
    walk(2);
    tl.to(
      pointer,
      { ...press(steps[2]), duration: 0.5, ease: "power2.inOut" },
      "+=0.35",
    );

    // "Done": it all goes away
    click(tl, pointer, "+=0.15");
    tl.to(
      bubble,
      { opacity: 0, y: steps[2].at.y + 6, duration: 0.25, ease: "power2.in" },
      "+=0.05",
    )
      .to(tour, { opacity: 0, duration: 0.35, ease: "power1.in" }, "<")
      .to(
        pointer,
        { x: 296, y: 196, duration: 0.55, ease: "power2.inOut" },
        "+=0.15",
      );
  },
} satisfies Animation;
