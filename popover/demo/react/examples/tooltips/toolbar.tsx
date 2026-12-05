import "../../../../skills/popover/popover.css";
import "../../../../gcp-css.css"; // class gcp-tooltip: the dark look of a tooltip (https://github.com/stopsopa/gcp-css)
import "interestfor"; // polyfill (npm install interestfor@latest), where interestfor is native it does nothing

import Draggable from "../../Draggable.tsx";

function Toolbar({ name, left }: { name: string; left: number }) {
  return (
    <Draggable name={name} style={{ left, top: 70 }}>
      <span data-drag-handle>||||</span>
      <button interestfor="tip-b">
        <b>B</b>
      </button>
      <button interestfor="tip-i">
        <i>I</i>
      </button>
      <button interestfor="tip-u">
        <u>U</u>
      </button>
    </Draggable>
  );
}

export default function Toolbars() {
  return (
    <>
      <Toolbar name="toolbar-1" left={30} />
      <Toolbar name="toolbar-2" left={200} />

      <span
        popover="auto"
        id="tip-b"
        data-popover
        className="bottom gcp-tooltip"
      >
        Bold
      </span>
      <span popover="auto" id="tip-i" data-popover className="gcp-tooltip">
        Italic
      </span>
      <span popover="auto" id="tip-u" data-popover className="gcp-tooltip">
        Underline
      </span>
    </>
  );
}
