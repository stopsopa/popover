/**
 * Knobs: radios above an example (Example.knobs in demos.ts) which change values IN ITS CODE, so
 * "Code of this demo" always shows the code which runs, with the chosen values written in it.
 *
 * Markers in the files of the examples, replaced with the chosen value (shown and run):
 *   {{name}}             html (attributes, text): the value as it is        class="menu {{side}}-top"
 *   knob("name")         JS / TSX: the value as a literal                    show({ position: knob("position") })
 *   ${knob("name")}      in a template literal: the value as it is
 *   ={knob("name")}      JSX attribute: ="value" for text, ={3000} for numbers, ={true} for booleans
 *   knob<Position>("p")  the type is for TypeScript only, removed as well
 * Lines with useKnobs (the import, const knob = useKnobs()) are removed: React runs the file itself and
 * reads the values with the hook (react/knobs.tsx), the code shown has the values written in.
 *
 * Knob.omitDefault: with the default value chosen the whole attribute (attr="{{name}}", attr={knob("name")})
 * or option of a call (a line key: knob("name"),) is not in the code at all, so the radios switch between
 * "no attribute" and "attribute with a value".
 * Its first radio is marked "(default)" and a note next to the radios says why the attribute is gone.
 *
 * Blocks: lines between a line with "knob-if name=value" and a line with "knob-end" (both in a comment of the
 * language, both removed) stay only when that value is chosen: one file, a different snippet for each value.
 * "knob-hide" ... "knob-end": never shown (React: what only the demo page needs to run all the blocks).
 *
 * Example.press: buttons instead of radios, in the place of the example. The file is only the final snippet
 * (no buttons, no listeners): a press writes the value into it and runs it.
 *
 * The url: ?k2=bottom-left,3000 (values of the knobs of example 2, in their order), none = defaults.
 */
export type Knob = {
  name: string;
  /** shown before the radios. Default: the name */
  label?: string;
  /** the first one is the default */
  values: (string | number | boolean)[];
  /**
   * the default is what the component does with no attribute: then the attribute is not written at all.
   * Only for an attribute which is nothing but the knob: attr="{{name}}", attr={knob("name")},
   * or an option in its own line: key: knob("name"),
   */
  omitDefault?: boolean;
};

export type KnobValues = Record<string, string | number | boolean>;

/** values from the url (decoded string): unknown / missing ones are the defaults */
export function knobValues(knobs: Knob[], raw: string): KnobValues {
  const parts = raw ? raw.split(",") : [];
  return Object.fromEntries(
    knobs.map((knob, i) => [
      knob.name,
      knob.values.find((value) => String(value) === parts[i]) ?? knob.values[0],
    ]),
  );
}

/** values -> the url, null when all are the defaults (the key goes away) */
export function encodeKnobs(knobs: Knob[], values: KnobValues): string | null {
  if (knobs.every((knob) => values[knob.name] === knob.values[0])) return null;
  return knobs.map((knob) => String(values[knob.name])).join(",");
}

/** text of a radio: the default of a knob with omitDefault is marked */
export const knobLabel = (knob: Knob, value: Knob["values"][number]) =>
  `${value}${knob.omitDefault && value === knob.values[0] ? " (default)" : ""}`;

/** shown after the radios of a knob with omitDefault */
export const KNOB_DEFAULT_NOTE =
  "default: no need to set it, so it is not in the code";

const call = String.raw`knob(?:<[^>]*>)?\("(\w+)"\)`;

/**
 * attr="{{name}}" / attr={knob("name")}: alone in its line (the line goes away) or among others.
 * An option of a call, key: knob("name"), alone in its line: the line goes away
 */
function omitAttribute(source: string, name: string) {
  const call = String.raw`knob(?:<[^>]*>)?\("${name}"\)`;
  const attribute = String.raw`[\w-]+=(?:"\{\{${name}\}\}"|\{${call}\})`;
  return source
    .replace(new RegExp(`^[ \\t]*\\w+:[ \\t]*${call},?[ \\t]*\\n`, "gm"), "")
    .replace(new RegExp(`^[ \\t]*${attribute}[ \\t]*\\n`, "gm"), "")
    .replace(new RegExp(`\\s+${attribute}`, "g"), "");
}

/** knob-if name=value ... knob-end: only the blocks of the chosen values stay, the marker lines go away */
function chooseBlocks(source: string, values: KnobValues) {
  if (!/knob-(if|hide)/.test(source)) return source;
  let keep = true;
  let ended = false; // the empty lines after a block go away with it
  const lines: string[] = [];
  for (const line of source.split("\n")) {
    const start = line.match(/knob-if (\w+)=(.*?)\s*(?:\*\/\}?|-->)?\s*$/);
    if (start) keep = String(values[start[1]]) === start[2];
    else if (line.includes("knob-hide")) keep = false;
    else if (line.includes("knob-end")) keep = ended = true;
    else if (keep && !(ended && !line.trim())) lines.push(line);
    if (line.trim() && !line.includes("knob-end")) ended = false;
  }
  return lines.join("\n");
}

/** the file with the values written in, see the top of this file */
export function applyKnobs(
  source: string,
  values: KnobValues,
  knobs: Knob[] = [],
): string {
  const value = (name: string) =>
    name in values ? values[name] : `{{${name}}}`;
  return knobs
    .filter((knob) => knob.omitDefault && values[knob.name] === knob.values[0])
    .reduce(
      (text, knob) => omitAttribute(text, knob.name),
      chooseBlocks(source, values),
    )
    .split("\n")
    .filter((line) => !line.includes("useKnobs"))
    .join("\n")
    .replace(new RegExp(String.raw`\$\{${call}\}`, "g"), (_, name) =>
      String(value(name)),
    )
    .replace(new RegExp(`=\\{${call}\\}`, "g"), (_, name) => {
      const v = value(name);
      return typeof v === "string" ? `="${v}"` : `={${v}}`;
    })
    .replace(new RegExp(call, "g"), (_, name) => JSON.stringify(value(name)))
    .replace(/\{\{(\w+)\}\}/g, (_, name) => String(value(name)));
}

/** the radios (gcp-css), the same markup for both flavours. Ids: knob-<example>-<name>-<value> */
export const knobId = (
  example: number,
  name: string,
  value: string | number | boolean,
) =>
  `knob-${example}-${name}-${String(value).replace(/\W+/g, "_")}`;
