// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// once per application: popoverTarget on any element and data-popover-hover, nothing to call
import "./popover-api/popover.js";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React
// interestfor polyfill (https://github.com/mfreed7/interestfor), once per application (main.tsx).
// Always import it: where interestfor is native (Chrome / Edge 142+) it does nothing.
// npm install interestfor@latest  (the same command updates it to the newest version)
import "interestfor";

export default function Example() {
  return (
    <>
      {/* interestfor: delays in CSS, on the element with the attribute */}
      <style>{`
        #my-button {
          interest-delay-start: 1s;
          interest-delay-end: 2s;
          /* the same for the polyfill, it reads custom properties */
          --interest-delay-start: 1s;
          --interest-delay-end: 2s;
        }
      `}</style>

      <button id="my-button" interestfor="my-native">
        interestfor
      </button>
      {/* popover.js: "show:hide" in ms */}
      <button popoverTarget="my-js" data-popover-hover="1000:2000">
        data-popover-hover
      </button>

      <div id="my-native" popover="auto" data-popover className="bottom">
        1s to show, 2s to hide
      </div>
      <div id="my-js" popover="manual" data-popover className="bottom">
        1s to show, 2s to hide
      </div>
    </>
  );
}
