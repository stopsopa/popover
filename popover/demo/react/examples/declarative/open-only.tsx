import "../../../../skills/popover-api/popover.css";

export default function OpenOnly() {
  return (
    <>
      <button popoverTarget="dec-only" popoverTargetAction="show">
        Open
      </button>

      <div id="dec-only" popover="manual" data-popover className="right">
        Only this button closes me
        <button popoverTarget="dec-only" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
