import "../../../../skills/popover-api/popover.css";
import "../../../../skills/popover-api/popover.ts"; // once per application, nothing to call

import Draggable from "../../Draggable.tsx"; // draggable box of the demo pages only, not a part of the solution

export default function SpanClick() {
  return (
    <>
      <Draggable name="span" style={{ left: 30, top: 40 }}>
        <span data-drag-handle></span>
        <span>
          A{" "}
          <span className="target" popoverTarget="anc-span" tabIndex={0}>
            span
          </span>{" "}
          in the middle of a sentence.
        </span>
        <span data-drag-handle></span>
      </Draggable>

      <Draggable name="td" style={{ left: 30, top: 120 }}>
        <span data-drag-handle></span>
        <table border={1}>
          <tbody>
            <tr>
              <td>a cell</td>
              <td className="target" popoverTarget="anc-td" tabIndex={0}>
                a cell with a popover
              </td>
            </tr>
          </tbody>
        </table>
        <span data-drag-handle></span>
      </Draggable>

      <div id="anc-span" popover="auto" data-popover>
        anchored to the span
      </div>
      <div id="anc-td" popover="auto" data-popover className="right">
        anchored to the td
        <button popoverTarget="anc-td" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
