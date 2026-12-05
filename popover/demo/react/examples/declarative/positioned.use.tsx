// once per application (main.tsx): popover.css from the popover skill, copied to ./popover/
import "./popover/popover.css";

export default function Example() {
  return (
    <>
      <button popoverTarget="my-popover">Toggle the popover</button>

      <div id="my-popover" popover="auto" data-popover className="right">
        Popover content
        <button popoverTarget="my-popover" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
