import "../../../../skills/popover-api/popover.css";
import "../../../../skills/popover-api/popover.ts";

import Draggable from "../../Draggable.tsx"; // draggable box of the demo pages only, not a part of the solution

export default function SpanHover() {
  return (
    <>
      <Draggable name="hover" style={{ left: 30, top: 40 }}>
        <span data-drag-handle></span>
        <span className="target" popoverTarget="anc-hover" data-popover-hover>
          hover the span
        </span>
        <span data-drag-handle></span>
      </Draggable>

      <div id="anc-hover" popover="manual" data-popover className="right">
        shown on hover
        <button popoverTarget="anc-hover" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
