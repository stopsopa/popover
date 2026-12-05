// once per application (main.tsx): popover.css from the popover skill, copied to ./popover/
import "./popover/popover.css";
// once per application: popoverTarget on any element and data-popover-hover, nothing to call
import "./popover/popover.js";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React

export default function Example() {
  return (
    <>
      <span popoverTarget="my-popover" data-popover-hover>
        hover the span
      </span>

      <div id="my-popover" popover="manual" data-popover className="right">
        shown on hover
        <button popoverTarget="my-popover" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
