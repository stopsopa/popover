// once per application (main.tsx): popover.css from the popover skill, copied to ./popover/
import "./popover/popover.css";
// once per application, class gcp-tooltip: the dark look of a tooltip. gcp-css.css from https://github.com/stopsopa/gcp-css
import "./gcp-css.css";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React
// For <button> and <a href>: interestfor polyfill (https://github.com/mfreed7/interestfor), once per application (main.tsx).
// Always import it: where interestfor is native (Chrome / Edge 142+) it does nothing.
// npm install interestfor@latest  (the same command updates it to the newest version)
import "interestfor";
// For any other element (<span>, <td> ...), once per application: popoverTarget + data-popover-hover, nothing to call
import "./popover/popover.js";

export default function Example() {
  return (
    <>
      {/* a button or a link: interestfor="id of the tooltip" */}
      <button interestfor="tip-save">Save</button>
      <a href="/docs" interestfor="tip-docs">
        Docs
      </a>

      {/* anything else: popoverTarget + data-popover-hover. tabIndex={0}: reachable with Tab, the tooltip shows on focus */}
      <span
        popoverTarget="tip-status"
        data-popover-hover
        tabIndex={0}
        aria-describedby="tip-status"
      >
        Draft
      </span>

      {/* the tooltips: popover="hint" data-popover + where (bottom, top, right ...) + gcp-tooltip */}
      <span
        id="tip-save"
        popover="hint"
        data-popover
        className="bottom gcp-tooltip"
      >
        Saves the project
      </span>
      <span
        id="tip-docs"
        popover="hint"
        data-popover
        className="bottom gcp-tooltip"
      >
        Opens the documentation
      </span>
      <span
        id="tip-status"
        popover="hint"
        data-popover
        className="bottom gcp-tooltip"
      >
        Not published yet
      </span>
    </>
  );
}
