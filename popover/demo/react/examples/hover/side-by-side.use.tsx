// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// once per application: popoverTarget on any element and data-popover-hover, nothing to call
import "./popover-api/popover.js";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React

// interestfor: native in Chrome / Edge 142+, the polyfill for the other browsers (once, in main.tsx)
if (!("interestForElement" in HTMLButtonElement.prototype)) {
  import(/* @vite-ignore */ "https://esm.sh/interestfor");
}

// the mouse can move into the popover: it stays open
export default function Example() {
  return (
    <>
      <button interestfor="my-native">interestfor</button>
      <button popoverTarget="my-js" data-popover-hover>
        data-popover-hover
      </button>

      <div id="my-native" popover="auto" data-popover className="bottom">
        native, <a href="#">a link</a>
        <button popoverTarget="my-native" popoverTargetAction="hide">
          Close
        </button>
      </div>
      <div id="my-js" popover="manual" data-popover className="bottom">
        popover.js, <a href="#">a link</a>
        <button popoverTarget="my-js" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
