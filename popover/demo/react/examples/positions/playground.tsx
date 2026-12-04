import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

import "../../../../lib/popover.css";
import "../../../../lib/popover.ts";

import { createUseQueryParams } from "../../../../queryparams/react/useQueryParams.ts";

import Draggable from "../../Draggable.tsx";
import { playgroundConfig, positions } from "../../../urlState.ts";

// state of this playground lives in the url: ?p=right&o=30&l=1
const { useQueryParams } = createUseQueryParams(playgroundConfig);

/** contenteditable text of a popover. React does not manage its content: it is set only when different */
function Editable({ value, onChange }: { value: string; onChange: (text: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // only when different: setting it would move the caret while typing
    if (ref.current!.textContent !== value) {
      ref.current!.textContent = value;
    }
  }, [value]);

  return (
    <div
      ref={ref}
      className="editable"
      contentEditable="plaintext-only"
      onInput={(e) => onChange(e.currentTarget.textContent || "")}
    />
  );
}

export default function Playground() {
  const { params, setParam } = useQueryParams();
  const { position, offset, lock } = params;

  const button = useRef<HTMLButtonElement>(null);
  const press = useRef<HTMLDivElement>(null);

  // open whenever this tab is visible. source: the button it is anchored to
  useEffect(() => {
    function open() {
      if (button.current!.offsetParent) {
        press.current!.showPopover({ source: button.current! });
      }
    }
    document.addEventListener("vanilla-tabs:change", open);
    open();
    return () => document.removeEventListener("vanilla-tabs:change", open);
  }, []);

  useEffect(() => {
    document.body.style.overflowX = lock ? "hidden" : "";
  }, [lock]);

  const style = { "--popover-offset": `${offset}px` } as CSSProperties;

  return (
    <>
      <div className="radios">
        {positions.map((p) => (
          <label key={p}>
            <input type="radio" name="position" value={p} checked={p === position} onChange={() => setParam("position", p)} />
            {p}
          </label>
        ))}
      </div>
      <p>
        <label>
          --popover-offset{" "}
          <input type="range" min="0" max="60" value={offset} onChange={(e) => setParam("offset", Number(e.target.value))} />{" "}
          <output>{offset}px</output>
        </label>
        &nbsp;{" "}
        <label>
          <input type="checkbox" checked={lock} onChange={(e) => setParam("lock", e.target.checked)} />{" "}
          no horizontal scroll (easier to reach the right edge)
        </label>
      </p>

      <div className="stage">
        <Draggable name="press" style={{ left: 130, top: 100 }}>
          <span data-drag-handle>⠿ drag</span>
          <button ref={button} id="pos-button" popoverTarget="pos-press">
            press
          </button>
          <span data-drag-handle>⠿ drag</span>
        </Draggable>
        <div ref={press} id="pos-press" popover="manual" data-popover className={position} style={style}>
          <Editable value={params.press} onChange={(text) => setParam("press", text)} />
          <button popoverTarget="pos-press" popoverTargetAction="hide">
            Close
          </button>
        </div>

        <Draggable name="hover" style={{ left: 470, top: 100, borderColor: "forestgreen" }}>
          <span data-drag-handle>⠿ drag</span>
          <span className="target" popoverTarget="pos-hover" data-popover-hover>
            hover (a span)
          </span>
          <span data-drag-handle>⠿ drag</span>
        </Draggable>
        <div id="pos-hover" popover="manual" data-popover className={position} style={style}>
          <Editable value={params.hover} onChange={(text) => setParam("hover", text)} />
          <a href="#playground">a link</a>
        </div>
      </div>

      <div className="code">
        <div className="cue">
          <span>not live: written by the grid above, edits are not run</span>
        </div>
        <ace-editor
        id="pos-code"
        lang="tsx"
        value={`import "popover.css";

<button popoverTarget="mypopover">anchor</button>

<div id="mypopover" popover="auto" data-popover className="${position}">content</div>`}
        ></ace-editor>
      </div>
    </>
  );
}
