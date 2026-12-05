/**
 * What the demo pages keep in the url (https://github.com/stopsopa/queryParams, copied to queryparams/).
 * The same configs are used by both flavours, so the links "the same in React" / "the same in
 * native JS" carry the query string over and the other page opens in the same state.
 *
 *   ?t=2            open tab of the page                       (demo/vanilla/page.ts, demo/react/Page.tsx)
 *   ?c=1            open sub-tab of the code of every example: 0 "Code of this demo", 1 "Use it in your project"
 *   ?p=right&o=30   the grid of "Positions": class and offset  (examples/positions/playground.*)
 *   ?l=1            ... and "no horizontal scroll"
 *   ?a=...&b=...    ... and the texts typed into its two popovers (contenteditable)
 *   ?d=press.130.100,hover.470.100      positions of the draggable boxes: name.left.top  (demo/bindDrag.ts)
 *   ?h2=N4Ig...     code of example 2 edited in the native JS flavour (html), compressed with lz-string
 *   ?x2=N4Ig...     code of example 2 edited in the React flavour (tsx)
 *                   Two keys: the two flavours show different code, each page restores its own.
 *   ?u2=... ?v2=... code of "Use it in your project" of example 2 edited: native JS (u), React (v)
 *   ?f=react        guide page (guide.html): flavour of the demo links           (demo/guide.ts)
 *   ?an=toast       ... the animation playing in the preview of "UI components"  (demo/animations/preview.ts)
 *   ?sp=0.4         ... and the speed of the animations: 0.2, 0.4 ... 6 (1 = normal, default 5)
 *   ?ap=40.120      ... and where that preview was dragged to: left.top of its top left corner (none: where it
 *                   starts, PREVIEW_POS). ?ap=dock: docked to the right edge of the window
 *   ?s2=1           example 2 shows its variant (the checkbox above it, Example.variant in demos.ts)
 *   ?k2=left,3000   values of the knobs of example 2 (radios above it, Example.knobs in demos.ts, knobs.ts)
 */
export const positions = [
  ["topleft", "top-left", "top", "top-right", "topright"],
  ["left-top", "cover-top-left", "cover-top", "cover-top-right", "right-top"],
  ["left", "cover-left", "center", "cover-right", "right"],
  [
    "left-bottom",
    "cover-bottom-left",
    "cover-bottom",
    "cover-bottom-right",
    "right-bottom",
  ],
  ["bottomleft", "bottom-left", "bottom", "bottom-right", "bottomright"],
].flat();

export const pageConfig = {
  tab: {
    default: 0,
    key: "t",
    history: "push" as const, // the back button of the browser returns to the previous tab
    encode: (value: number) => String(value),
    decode: (value: string) => {
      const index = Number(value);
      return Number.isInteger(index) && index >= 0 ? index : 0;
    },
  },
  // the same for all examples of a page: chosen once, it stays while going through the tabs
  code: {
    default: 0,
    key: "c",
    history: "push" as const,
    encode: (value: number) => String(value),
    decode: (value: string) => (value === "1" ? 1 : 0),
  },
};

export const guideConfig = {
  flavour: {
    default: "vanilla" as "vanilla" | "react",
    key: "f",
    encode: (value: string) => value,
    decode: (value: string) =>
      value === "react" ? ("react" as const) : ("vanilla" as const),
  },
  // slug of the animation open in the preview, "" = closed
  anim: {
    default: "",
    key: "an",
    encode: (value: string) => value,
    decode: (value: string) => (/^[a-z0-9-]+$/.test(value) ? value : ""),
  },
  speed: {
    default: 5 as number, // SPEED.initial (declared below)
    key: "sp",
    encode: (value: number) => String(value),
    decode: (value: string) => clampSpeed(Number(value)),
  },
  // top left corner of the preview, null = docked to the right edge ("dock" in the url)
  pos: {
    default: [420, 210] as [number, number] | null, // PREVIEW_POS (declared below)
    key: "ap",
    encode: (value: [number, number] | null) =>
      value ? value.join(".") : "dock",
    decode: (value: string) => {
      if (value === "dock") return null;
      const match = /^(-?\d+)\.(-?\d+)$/.exec(value);
      return match
        ? ([Number(match[1]), Number(match[2])] as [number, number])
        : PREVIEW_POS;
    },
  },
};

/** where the preview of the animations starts: left, top of its top left corner (guideConfig.pos) */
export const PREVIEW_POS: [number, number] = [420, 210];

/** speeds of the animations: 0.2, 0.4 ... 1 ... 6. initial: what a visitor starts with (guideConfig.speed) */
export const SPEED = { min: 0.2, max: 6, step: 0.2, initial: 5 };

export function clampSpeed(value: number) {
  if (!Number.isFinite(value)) return SPEED.initial;
  const steps = Math.round(value / SPEED.step);
  return Number(
    Math.min(SPEED.max, Math.max(SPEED.min, steps * SPEED.step)).toFixed(1),
  );
}

export const playgroundConfig = {
  position: {
    default: "right-bottom",
    key: "p",
    encode: (value: string) => value,
    decode: (value: string) =>
      positions.includes(value) ? value : "right-bottom",
  },
  offset: {
    default: 10,
    key: "o",
    fastChanging: true, // a slider
    encode: (value: number) => String(value),
    decode: (value: string) => {
      const offset = Number(value);
      return offset >= 0 && offset <= 60 ? offset : 10;
    },
  },
  lock: {
    default: false,
    key: "l",
    encode: (value: boolean) => (value ? "1" : "0"),
    decode: (value: string) => value === "1",
  },
  // texts of the two popovers, editable to see how a popover of another size is placed
  press: {
    default: 'popover="manual", type here',
    key: "a",
    fastChanging: true, // typing
    encode: (value: string) => value,
    decode: (value: string) => value,
  },
  hover: {
    default: "shown on hover, type here",
    key: "b",
    fastChanging: true,
    encode: (value: string) => value,
    decode: (value: string) => value,
  },
};

/** positions of the draggable boxes of a page: { press: [130, 100] } <-> press.130.100,hover.470.100 */
export type Boxes = Record<string, [number, number]>;

export const dragConfig = {
  boxes: {
    default: {} as Boxes,
    key: "d",
    encode: (value: Boxes) =>
      Object.entries(value)
        .map(([name, [left, top]]) => `${name}.${left}.${top}`)
        .join(","),
    decode: (value: string) => {
      const boxes: Boxes = {};
      // "~" and fractions: links made by older versions of the page
      for (const part of value.split(/[,~]/)) {
        const match =
          /^([a-z0-9-]+)\.(-?\d+(?:\.\d+)?)\.(-?\d+(?:\.\d+)?)$/.exec(part);
        if (match)
          boxes[match[1]] = [
            Math.round(Number(match[2])),
            Math.round(Number(match[3])),
          ];
      }
      return boxes;
    },
  },
};

type LZ = {
  compressToEncodedURIComponent: (input: string) => string;
  decompressFromEncodedURIComponent: (compressed: string) => string | null;
};

/**
 * Content of the editors. "" (the default, nothing in the url) means: not edited, the file is shown.
 * The lz-string library is an argument, because the native JS pages get it from the cdn (a global)
 * and the React pages from node_modules (bundled).
 */
export function codeConfig(LZString: LZ) {
  const code = (key: string) => ({
    default: "",
    key,
    fastChanging: true, // typing
    encode: (value: string) => LZString.compressToEncodedURIComponent(value),
    // the url is user input: a damaged value gives null - back to the file
    decode: (value: string) =>
      LZString.decompressFromEncodedURIComponent(value) || "",
  });
  return {
    html: code("h"),
    tsx: code("x"),
    useHtml: code("u"),
    useTsx: code("v"),
  };
}

/** checkbox of an example with a variant: s1, s2 ... (number of the example, as on its tab) */
export const variantConfig = {
  variant: {
    default: false,
    key: "s",
    history: "push" as const,
    encode: (value: boolean) => (value ? "1" : "0"),
    decode: (value: string) => value === "1",
  },
};

/** radios of an example with knobs (Example.knobs, ./knobs.ts): k1, k2 ... values joined with , */
export const knobsConfig = {
  knobs: {
    default: "",
    key: "k",
    history: "push" as const,
    encode: (value: string) => value,
    decode: (value: string) => value,
  },
};

/** one editor per example: h1, h2 ... / x1, x2 ... (number of the example, as on its tab) */
export const codeKey = (key: string, example: number) => `${key}${example}`;
