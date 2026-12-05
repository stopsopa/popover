// once per application (main.tsx): popover.css from the popover skill, copied to ./popover/
import "./popover/popover.css";

export default function Example() {
  return (
    <>
      <button popoverTarget="my-popover" popoverTargetAction="show">
        Open
      </button>

      <div id="my-popover" popover="manual" data-popover className="right">
        Only this button closes me
        <button popoverTarget="my-popover" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
