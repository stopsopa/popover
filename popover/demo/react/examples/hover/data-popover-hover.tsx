import "../../../../skills/popover-api/popover.css";
import "../../../../skills/popover-api/popover.ts"; // once per application, nothing to call

export default function DataPopoverHover() {
  return (
    <>
      <button popoverTarget="hov-js" data-popover-hover>
        hover me
      </button>

      <div
        id="hov-js"
        popover="manual"
        data-popover
        contentEditable="plaintext-only"
        suppressContentEditableWarning
      >
        shown by data-popover-hover
      </div>
    </>
  );
}
