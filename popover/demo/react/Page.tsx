import type { ComponentType } from "react";

import { demos, sourceUrl } from "../demos.ts";
import type { Demo } from "../demos.ts";

import "../demo.css";

export type Loaded = {
  Component: ComponentType;
  /** text of the file of the component */
  source: string;
};

/**
 * A React demo page: the same texts as in the native JS flavour (../demos.ts). Every example is a
 * component from ./examples/<slug>/<name>.tsx, rendered and shown as source next to it.
 */
export default function Page({ demo, examples }: { demo: Demo; examples: Loaded[] }) {
  const index = demos.indexOf(demo);
  const prev = demos[index - 1];
  const next = demos[index + 1];

  return (
    <>
      <nav className="nav">
        <h1>
          {index + 1}. {demo.title}
        </h1>
        <span className="flavour">React</span>
        <a href="../../">up ..</a>
        <a href={`../vanilla/${demo.slug}.html`}>the same in native JS</a>
        <a href={sourceUrl(`demo/react/examples/${demo.slug}`)} target="_blank">
          source
        </a>
        <span className="spacer"></span>
        {prev && (
          <a href={`./${prev.slug}.html`}>
            &larr; {index}. {prev.title}
          </a>
        )}
        {next && (
          <a href={`./${next.slug}.html`}>
            {index + 2}. {next.title} &rarr;
          </a>
        )}
      </nav>
      <div className="intro" dangerouslySetInnerHTML={{ __html: demo.intro }} />
      {demo.examples.map((example, i) => {
        const { Component, source } = examples[i];
        return (
          <section className="example" id={example.name} key={example.name}>
            <h2>{example.title}</h2>
            <div className="text" dangerouslySetInnerHTML={{ __html: example.text }} />
            <div className="columns">
              <div className="live" style={example.height ? { minHeight: example.height } : undefined}>
                <Component />
              </div>
              {example.code !== false && <ace-editor lang="tsx" readonly="" value={source.trim()}></ace-editor>}
            </div>
          </section>
        );
      })}
    </>
  );
}
