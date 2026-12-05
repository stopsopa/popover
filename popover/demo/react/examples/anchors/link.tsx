import "../../../../skills/popover-api/popover.css";
import "interestfor"; // polyfill (npm install interestfor@latest), where interestfor is native it does nothing

import Draggable from "../../Draggable.tsx"; // draggable box of the demo pages only, not a part of the solution

export default function Link() {
  return (
    <>
      <Draggable name="link" style={{ left: 30, top: 40 }}>
        <span data-drag-handle></span>
        <span>
          Read about the{" "}
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/API/Popover_API"
            target="_blank"
            interestfor="anc-link"
          >
            Popover API
          </a>{" "}
          on MDN.
        </span>
        <span data-drag-handle></span>
      </Draggable>

      <div id="anc-link" popover="hint" data-popover className="bottom-left">
        <strong>developer.mozilla.org</strong>
        <br />
        Popover API: a standard way to show content on top of the page
      </div>
    </>
  );
}
