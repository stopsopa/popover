/**
 * What the demo pages keep in the url (https://github.com/stopsopa/queryParams, copied to queryparams/).
 * The same configs are used by both flavours, so the links "the same in React" / "the same in
 * native JS" carry the query string over and the other page opens in the same state.
 *
 *   ?t=2            open tab of the page                       (demo/vanilla/page.ts, demo/react/Page.tsx)
 *   ?p=right&o=30   the grid of "Positions": class and offset  (examples/positions/playground.*)
 *   ?l=1            ... and "no horizontal scroll"
 *   ?a=...&b=...    ... and the texts typed into its two popovers (contenteditable)
 *   ?d=press.130.100~hover.470.100      positions of the draggable boxes: name.left.top  (demo/bindDrag.ts)
 *   ?h2=N4Ig...     code of example 2 edited in the native JS flavour (html), compressed with lz-string
 *   ?x2=N4Ig...     code of example 2 edited in the React flavour (tsx)
 *                   Two keys: the two flavours show different code, each page restores its own.
 */
export const positions = [
  ["topleft", "top-left", "top", "top-right", "topright"],
  ["left-top", "cover-top-left", "cover-top", "cover-top-right", "right-top"],
  ["left", "cover-left", "center", "cover-right", "right"],
  ["left-bottom", "cover-bottom-left", "cover-bottom", "cover-bottom-right", "right-bottom"],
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
};

export const playgroundConfig = {
  position: {
    default: "top",
    key: "p",
    encode: (value: string) => value,
    decode: (value: string) => (positions.includes(value) ? value : "top"),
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

/** positions of the draggable boxes of a page: { press: [130, 100] } <-> press.130.100~hover.470.100 */
export type Boxes = Record<string, [number, number]>;

export const dragConfig = {
  boxes: {
    default: {} as Boxes,
    key: "d",
    encode: (value: Boxes) =>
      Object.entries(value)
        .map(([name, [left, top]]) => `${name}.${left}.${top}`)
        .join("~"),
    decode: (value: string) => {
      const boxes: Boxes = {};
      for (const part of value.split("~")) {
        const match = /^([a-z0-9-]+)\.(-?\d+)\.(-?\d+)$/.exec(part);
        if (match) boxes[match[1]] = [Number(match[2]), Number(match[3])];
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
    decode: (value: string) => LZString.decompressFromEncodedURIComponent(value) || "",
  });
  return { html: code("h"), tsx: code("x") };
}

/** one editor per example: h1, h2 ... / x1, x2 ... (number of the example, as on its tab) */
export const codeKey = (key: string, example: number) => `${key}${example}`;
