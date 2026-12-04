import "../../../../lib/popover.css";
import "../../../../lib/popover.ts"; // once per application, nothing to call

export default function DataPopoverHover() {
  return (
    <>
      <button popoverTarget="hov-js" data-popover-hover>
        hover me
      </button>

      <div id="hov-js" popover="manual" data-popover>
        shown by data-popover-hover
      </div>
    </>
  );
}
