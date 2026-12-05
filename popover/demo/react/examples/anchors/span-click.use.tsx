// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// once per application: popoverTarget on any element and data-popover-hover, nothing to call
import "./popover-api/popover.js";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React

// tabIndex={0}: reachable with the keyboard, Enter and Space open it
export default function Example() {
  return (
    <>
      <p>
        A{" "}
        <span popoverTarget="my-popover" tabIndex={0}>
          span
        </span>{" "}
        in a sentence.
      </p>

      <div id="my-popover" popover="auto" data-popover>
        anchored to the span
      </div>
    </>
  );
}
