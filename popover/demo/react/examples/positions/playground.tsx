import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import "../../../../lib/popover.css";
import "../../../../lib/popover.ts";

import Draggable from "../../Draggable.tsx";

const positions = [
  ["topleft", "top-left", "top", "top-right", "topright"],
  ["left-top", "cover-top-left", "cover-top", "cover-top-right", "right-top"],
  ["left", "cover-left", "center", "cover-right", "right"],
  ["left-bottom", "cover-bottom-left", "cover-bottom", "cover-bottom-right", "right-bottom"],
  ["bottomleft", "bottom-left", "bottom", "bottom-right", "bottomright"],
].flat();

export default function Playground() {
  const [position, setPosition] = useState("top");
  const [offset, setOffset] = useState(10);

  const button = useRef<HTMLButtonElement>(null);
  const press = useRef<HTMLDivElement>(null);

  // open from the start. source: the button it is anchored to
  useEffect(() => {
    press.current!.showPopover({ source: button.current! });
  }, []);

  const style = { "--popover-offset": `${offset}px` } as CSSProperties;

  return (
    <>
      <div className="radios">
        {positions.map((p) => (
          <label key={p}>
            <input type="radio" name="position" value={p} checked={p === position} onChange={() => setPosition(p)} />
            {p}
          </label>
        ))}
      </div>
      <p>
        <label>
          --popover-offset{" "}
          <input type="range" min="0" max="60" value={offset} onChange={(e) => setOffset(Number(e.target.value))} />{" "}
          <output>{offset}px</output>
        </label>
        &nbsp;{" "}
        <label>
          <input
            type="checkbox"
            onChange={(e) => {
              document.body.style.overflowX = e.target.checked ? "hidden" : "";
            }}
          />{" "}
          no horizontal scroll (easier to reach the right edge)
        </label>
      </p>

      <div className="stage">
        <Draggable style={{ left: 130, top: 100 }}>
          <span data-drag-handle>⠿ drag</span>
          <button ref={button} id="pos-button" popoverTarget="pos-press">
            press
          </button>
        </Draggable>
        <div ref={press} id="pos-press" popover="manual" data-popover className={position} style={style}>
          popover="manual"
          <button popoverTarget="pos-press" popoverTargetAction="hide">
            Close
          </button>
        </div>

        <Draggable style={{ left: 470, top: 100, borderColor: "forestgreen" }}>
          <span data-drag-handle>⠿ drag</span>
          <span className="target" popoverTarget="pos-hover" data-popover-hover>
            hover (a span)
          </span>
        </Draggable>
        <div id="pos-hover" popover="manual" data-popover className={position} style={style}>
          shown on hover, <a href="#playground">a link</a>
        </div>
      </div>

      <ace-editor
        id="pos-code"
        lang="tsx"
        readonly=""
        value={`import "popover.css";

<button popoverTarget="mypopover">anchor</button>

<div id="mypopover" popover="auto" data-popover className="${position}">content</div>`}
      ></ace-editor>
    </>
  );
}
