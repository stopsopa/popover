import { useEffect, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";

import LZString from "lz-string";

import {
  createUseQueryParams,
  useLocationSearch,
} from "../../queryparams/react/useQueryParams.ts";

import { Tabs, Tab } from "../tabs/Tabs.tsx";
import "../tabs/vanilla-tabs.css";

import { demos, explanation, github, sourceUrl } from "../demos.ts";
import type { Demo, Example } from "../demos.ts";
import {
  codeConfig,
  codeKey,
  knobsConfig,
  pageConfig,
  variantConfig,
} from "../urlState.ts";
import {
  applyKnobs,
  encodeKnobs,
  knobId,
  knobLabel,
  knobValues,
  KNOB_DEFAULT_NOTE,
} from "../knobs.ts";
import { KnobsContext } from "./knobs.tsx";
import UrlBar from "./UrlBar.tsx";
import { techIcons, techNames } from "../techIcons.ts";

import "../../gcp-css.css";
import "../demo.css";

export type Loaded = {
  Component: ComponentType;
  /** text of the file of the component */
  source: string;
  /** text of <name>.use.tsx: the minimal version for a project, "Use it in your project" */
  use: string;
  /** <name>.<variant>.tsx: the example with its checkbox ticked (Example.variant in ../demos.ts) */
  variant?: { Component: ComponentType; source: string };
};

// the open tab is kept in the url (?t=2)
const { useQueryParams } = createUseQueryParams(pageConfig);

// content of the editors, compressed: ?x2=...
const { useQueryParams: useCode } = createUseQueryParams(
  codeConfig(LZString),
  codeKey,
);

// radios of an example with knobs: ?k2=left,3000
const { useQueryParams: useKnobParams } = createUseQueryParams(
  knobsConfig,
  codeKey,
);

// checkbox of an example with a variant: ?s2=1
const { useQueryParams: useVariant } = createUseQueryParams(
  variantConfig,
  codeKey,
);

/**
 * One editor <-> its param in the url (?x2 the component, ?v2 "Use it in your project"): shows the edited
 * version from the url, or the original text
 */
function Code({
  number,
  source,
  param,
  children,
}: {
  number: number;
  source: string;
  param: "tsx" | "useTsx";
  /** text of the cue above the editor */
  children: ReactNode;
}) {
  const { params, setParam } = useCode(number);

  const editor = useRef<HTMLElement & { value: string }>(null);

  // editor -> url. "input" fires only for edits made by the user. null: back to the original, key removed
  useEffect(() => {
    const element = editor.current!;
    const input = () =>
      setParam(param, element.value === source ? null : element.value);
    element.addEventListener("input", input);
    return () => element.removeEventListener("input", input);
  }, [setParam, source, param]);

  return (
    <div className="code">
      <div className="cue">
        <span>{children}</span>
        <button
          type="button"
          hidden={!params[param]}
          onClick={() => setParam(param, null)}
        >
          reset the code
        </button>
      </div>
      <ace-editor
        ref={editor}
        lang="tsx"
        value={params[param] || source}
      ></ace-editor>
    </div>
  );
}

/** content of the tab of one example: explanation, the checkbox of its variant, the example, the code */
function ExampleBody({
  demo,
  example,
  number,
  loaded,
  search,
}: {
  demo: Demo;
  example: Example;
  /** of the example, as on its tab: keys in the url h2, x2, s2 ... */
  number: number;
  loaded: Loaded;
  search: string;
}) {
  const { params, setParam } = useQueryParams();
  const { setParam: setCode } = useCode(number);
  const { params: variant, setParam: setVariant } = useVariant(number);

  // the checkbox above the example: its variant (example.variant) instead of the file
  const { Component, source } =
    example.variant && variant.variant && loaded.variant
      ? loaded.variant
      : loaded;
  const { use } = loaded;

  // the radios above the example (example.knobs): values for the component and written into the code shown
  const { params: knobParams, setParam: setKnobs } = useKnobParams(number);
  const knobs = example.knobs || [];
  const values = knobValues(knobs, knobParams.knobs);

  // Example.press: a press of a knob button waits here until the component has its value, then clicks its button
  const hidden = useRef<HTMLDivElement>(null);
  const pressed = useRef<string | null | undefined>(undefined);
  const [, again] = useState(0);
  useEffect(() => {
    if (pressed.current !== encodeKnobs(knobs, values)) return;
    pressed.current = undefined;
    // one button, or one for each value of the knob of the knob-if blocks: the one of the chosen value
    const buttons =
      hidden.current?.querySelectorAll<HTMLElement>(":scope > button") ?? [];
    const blocks =
      knobs.find((knob) => source.includes(`knob-if ${knob.name}=`)) ??
      knobs[0];
    const index = blocks.values.indexOf(values[blocks.name]);
    (buttons.length > 1 ? buttons[index] : buttons[0])?.click();
  });

  return (
    <section className="example" id={example.name}>
      <div
        className="text gcp-css"
        dangerouslySetInnerHTML={{ __html: explanation(example) }}
      />
      {example.variant && (
        <div className="gcp-css variant checkbox-wrapper">
          <input
            type="checkbox"
            id={`variant-${number}`}
            checked={variant.variant}
            onChange={(e) => {
              // edits of the code belong to the other variant: dropped
              setCode("tsx", null);
              setVariant("variant", e.target.checked);
            }}
          />
          <label htmlFor={`variant-${number}`}>{example.variant.label}</label>
        </div>
      )}
      {example.knobs && !example.press && (
        <div className="gcp-css knobs">
          {knobs.map((knob) => (
            <div className="knob" key={knob.name}>
              <span className="knob-label">{knob.label ?? knob.name}</span>
              {knob.values.map((value) => (
                <div className="radio-wrapper" key={String(value)}>
                  <input
                    type="radio"
                    name={`knob-${number}-${knob.name}`}
                    id={knobId(number, knob.name, value)}
                    value={String(value)}
                    checked={values[knob.name] === value}
                    onChange={() => {
                      // edits of the code were made for other values: dropped
                      setCode("tsx", null);
                      setKnobs(
                        "knobs",
                        encodeKnobs(knobs, { ...values, [knob.name]: value }),
                      );
                    }}
                  />
                  <label htmlFor={knobId(number, knob.name, value)}>
                    {knobLabel(knob, value)}
                  </label>
                </div>
              ))}
              {knob.omitDefault && (
                <small className="knob-note">{KNOB_DEFAULT_NOTE}</small>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="columns">
        <div
          className="live"
          style={example.height ? { minHeight: example.height } : undefined}
        >
          {example.press && (
            <div className="knobs press">
              {knobs.map((knob) => (
                <div className="knob" key={knob.name}>
                  <span className="knob-label">{knob.label ?? knob.name}</span>
                  {knob.values.map((value) => (
                    <button
                      type="button"
                      key={String(value)}
                      id={knobId(number, knob.name, value)}
                      aria-pressed={values[knob.name] === value}
                      onClick={() => {
                        const next = { ...values, [knob.name]: value };
                        pressed.current = encodeKnobs(knobs, next);
                        setCode("tsx", null);
                        setKnobs("knobs", pressed.current);
                        again((n) => n + 1); // the same button again: no change of the url
                      }}
                    >
                      {knobLabel(knob, value)}
                    </button>
                  ))}
                  {knob.omitDefault && (
                    <small className="knob-note">{KNOB_DEFAULT_NOTE}</small>
                  )}
                </div>
              ))}
            </div>
          )}
          {/* Example.press: the component is its code, the buttons above click its button */}
          <div ref={hidden} className="run" hidden={example.press}>
            <KnobsContext.Provider value={values}>
              <Component />
            </KnobsContext.Provider>
          </div>
        </div>
        {example.code !== false && (
          // the open sub-tab is the same for every example, kept in the url (?c=1)
          <Tabs
            className="code-tabs"
            index={params.code}
            onChange={(index) => setParam("code", index)}
          >
            <Tab label="Code of this demo">
              {/* a component can not be run from its text in the browser: only the native JS flavour is live */}
              <Code
                number={number}
                source={applyKnobs(source.trim(), values, knobs)}
                param="tsx"
              >
                {example.press &&
                  "the whole code of the button pressed on the left. "}
                not live: source of the component. To edit and see the result
                use{" "}
                <a href={`../vanilla/${demo.slug}.html${search}`}>
                  the native JS flavour
                </a>
              </Code>
            </Tab>
            <Tab label="Use it in your project">
              <Code number={number} source={use.trim()} param="useTsx">
                not run here: the minimal version for your project. Copy the
                files it imports from the{" "}
                <a
                  href={`${github}/tree/main/popover/skills/popover`}
                  target="_blank"
                >
                  popover skill
                </a>{" "}
                to ./popover/
              </Code>
            </Tab>
          </Tabs>
        )}
      </div>
    </section>
  );
}

/**
 * A React demo page: the same texts as in the native JS flavour (../demos.ts), shown as a row of
 * tabs: "About" + one tab per example. Every example is a component from
 * ./examples/<slug>/<name>.tsx, rendered and shown as source next to it.
 */
export default function Page({
  demo,
  examples,
}: {
  demo: Demo;
  examples: Loaded[];
}) {
  const { params, setParam } = useQueryParams();

  // whole query string, for the link to the other flavour: it opens exactly in the same state
  const search = useLocationSearch();

  const index = demos.indexOf(demo);
  const prev = demos[index - 1];
  const next = demos[index + 1];

  return (
    <>
      <UrlBar />
      <nav className="nav">
        <span
          className="tech-icon"
          role="img"
          title={techNames.react}
          aria-label={techNames.react}
          data-testid="tech-icon"
          dangerouslySetInnerHTML={{ __html: techIcons.react }}
        />
        <h1>
          {index + 1}. {demo.title}
        </h1>
        <span className="flavour">React</span>
        {/* the page without its query string: every state kept in the url back to its default */}
        <a href={`./${demo.slug}.html`} className="gcp-css" data-testid="reset">
          reset
        </a>
        <a href="../../" className="gcp-css secondary">
          up ..
        </a>
        <a href="../../guide.html" className="gcp-css secondary" data-testid="guide">
          guide
        </a>
        <a
          href={`../vanilla/${demo.slug}.html${search}`}
          className="gcp-css secondary"
          id="other-flavour"
        >
          the same in native JS
        </a>
        <a
          href={sourceUrl(`demo/react/examples/${demo.slug}`)}
          className="gcp-css secondary"
          target="_blank"
        >
          source
        </a>
        <span className="spacer"></span>
        {prev && (
          <a href={`./${prev.slug}.html`} className="gcp-css secondary">
            &larr; {index}. {prev.title}
          </a>
        )}
        {next && (
          <a href={`./${next.slug}.html`} className="gcp-css secondary">
            {index + 2}. {next.title} &rarr;
          </a>
        )}
      </nav>
      <Tabs
        id="tabs"
        index={params.tab}
        onChange={(index) => setParam("tab", index)}
        onShow={({ parent, tab }) => {
          // a popover is rendered in the top layer: it would stay on the screen after its tab is hidden
          parent
            .querySelectorAll<HTMLElement>(":popover-open")
            .forEach((popover) => {
              if (!tab.contains(popover)) popover.hidePopover();
            });
        }}
      >
        <Tab label="About">
          <div
            className="intro gcp-css"
            dangerouslySetInnerHTML={{ __html: demo.intro }}
          />
        </Tab>
        {demo.examples.map((example, i) => {
          return (
            <Tab key={example.name} label={`${i + 1}. ${example.title}`}>
              <ExampleBody
                demo={demo}
                example={example}
                number={i + 1}
                loaded={examples[i]}
                search={search}
              />
            </Tab>
          );
        })}
      </Tabs>
    </>
  );
}
