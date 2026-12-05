// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// once per application: popoverTarget on any element and data-popover-hover, nothing to call
import "./popover-api/popover.js";

export default function Example() {
  return (
    <>
      <button popoverTarget="my-popover" data-popover-hover>
        hover me
      </button>

      <div id="my-popover" popover="manual" data-popover>
        shown by data-popover-hover
      </div>
    </>
  );
}
