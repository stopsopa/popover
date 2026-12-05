import "../../../../skills/popover-api/popover.css";
import "../../../../skills/popover-api/popover.ts";

export default function SpanHover() {
  return (
    <>
      <span className="target" popoverTarget="anc-hover" data-popover-hover>
        hover the span
      </span>

      <div id="anc-hover" popover="manual" data-popover className="right">
        shown on hover
        <button popoverTarget="anc-hover" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
