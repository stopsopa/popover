// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React
// interestfor polyfill (https://github.com/mfreed7/interestfor), once per application (main.tsx).
// Always import it: where interestfor is native (Chrome / Edge 142+) it does nothing.
// npm install interestfor@latest  (the same command updates it to the newest version)
import "interestfor";

export default function Example() {
  return (
    <>
      <button popoverTarget="my-panel">Open a panel</button>
      <button interestfor="my-tip">hover me</button>

      <div id="my-panel" popover="auto" data-popover className="bottom-left">
        an auto popover, stays open
      </div>

      {/* hint: does not close auto popovers */}
      <span id="my-tip" popover="hint" data-popover>
        a tooltip
      </span>
    </>
  );
}
