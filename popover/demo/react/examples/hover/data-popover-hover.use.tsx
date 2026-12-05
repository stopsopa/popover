// once per application (main.tsx): popover.css from the popover skill, copied to ./popover/
import "./popover/popover.css";
// once per application: popoverTarget on any element and data-popover-hover, nothing to call
import "./popover/popover.js";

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
