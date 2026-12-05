import "../../../../skills/popover-api/popover.css";
import "../../../../skills/popover-api/popover.ts"; // once per application, nothing to call

export default function SpanClick() {
  return (
    <>
      <p>
        A{" "}
        <span className="target" popoverTarget="anc-span" tabIndex={0}>
          span
        </span>{" "}
        in the middle of a sentence.
      </p>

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
