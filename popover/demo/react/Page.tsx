import { useEffect, useRef } from "react";
import type { ComponentType } from "react";

import LZString from "lz-string";

import { createUseQueryParams, useLocationSearch } from "../../queryparams/react/useQueryParams.ts";

import { Tabs, Tab } from "../tabs/Tabs.tsx";
import "../tabs/vanilla-tabs.css";

import { demos, explanation, sourceUrl } from "../demos.ts";
import type { Demo } from "../demos.ts";
import { codeConfig, codeKey, pageConfig } from "../urlState.ts";
import UrlBar from "./UrlBar.tsx";

import "../../gcp-css.css";
import "../demo.css";

export type Loaded = {
  Component: ComponentType;
  /** text of the file of the component */
  source: string;
};

// the open tab is kept in the url (?t=2)
const { useQueryParams } = createUseQueryParams(pageConfig);

// content of the editors, compressed: ?x2=...
const { useQueryParams: useCode } = createUseQueryParams(codeConfig(LZString), codeKey);

/** editor of one example: shows the edited version from the url, or the file of the component */
function Code({ number, source, vanilla }: { number: number; source: string; vanilla: string }) {
  const { params, setParam } = useCode(number);

  const editor = useRef<HTMLElement & { value: string }>(null);

  // editor -> url. "input" fires only for edits made by the user. null: back to the file, key removed
  useEffect(() => {
    const element = editor.current!;
    const input = () => setParam("tsx", element.value === source ? null : element.value);
    element.addEventListener("input", input);
    return () => element.removeEventListener("input", input);
  }, [setParam, source]);

  return (
    <div className="code">
      {/* a component can not be run from its text in the browser: only the native JS flavour is live */}
      <div className="cue">
        <span>
          not live: source of the component. To edit and see the result use <a href={vanilla}>the native JS flavour</a>
        </span>
        <button type="button" hidden={!params.tsx} onClick={() => setParam("tsx", null)}>
          reset the code
        </button>
      </div>
      <ace-editor ref={editor} lang="tsx" value={params.tsx || source}></ace-editor>
    </div>
  );
}

/**
 * A React demo page: the same texts as in the native JS flavour (../demos.ts), shown as a row of
 * tabs: "About" + one tab per example. Every example is a component from
 * ./examples/<slug>/<name>.tsx, rendered and shown as source next to it.
 */
export default function Page({ demo, examples }: { demo: Demo; examples: Loaded[] }) {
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
        <a href={`../vanilla/${demo.slug}.html${search}`} className="gcp-css secondary" id="other-flavour">
          the same in native JS
        </a>
        <a href={sourceUrl(`demo/react/examples/${demo.slug}`)} className="gcp-css secondary" target="_blank">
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
          parent.querySelectorAll<HTMLElement>(":popover-open").forEach((popover) => {
            if (!tab.contains(popover)) popover.hidePopover();
          });
        }}
      >
        <Tab label="About">
          <div className="intro gcp-css" dangerouslySetInnerHTML={{ __html: demo.intro }} />
        </Tab>
        {demo.examples.map((example, i) => {
          const { Component, source } = examples[i];
          return (
            <Tab key={example.name} label={`${i + 1}. ${example.title}`}>
              <section className="example" id={example.name}>
                <div className="text gcp-css" dangerouslySetInnerHTML={{ __html: explanation(example) }} />
                <div className="columns">
                  <div className="live" style={example.height ? { minHeight: example.height } : undefined}>
                    <Component />
                  </div>
                  {example.code !== false && (
                    <Code number={i + 1} source={source.trim()} vanilla={`../vanilla/${demo.slug}.html${search}`} />
                  )}
                </div>
              </section>
            </Tab>
          );
        })}
      </Tabs>
    </>
  );
}
