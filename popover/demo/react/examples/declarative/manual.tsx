import "../../../../skills/popover-api/popover.css";

export default function Manual() {
  return (
    <>
      <button popoverTarget="dec-manual-1">Toggle #1</button>
      <button popoverTarget="dec-manual-2">Toggle #2</button>

      <div
        id="dec-manual-1"
        popover="manual"
        data-popover
        className="bottom-left"
      >
        Popover #1
        <button popoverTarget="dec-manual-1" popoverTargetAction="hide">
          Close
        </button>
      </div>
      <div id="dec-manual-2" popover="manual" data-popover className="right">
        Popover #2
        <button popoverTarget="dec-manual-2" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
