// once per application (main.tsx): popover.css from the popover skill, copied to ./popover/
import "./popover/popover.css";
// optional, class gcp-tooltip: the dark look of a tooltip. gcp-css.css from https://github.com/stopsopa/gcp-css
import "./gcp-css.css";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React
// interestfor polyfill (https://github.com/mfreed7/interestfor), once per application (main.tsx).
// Always import it: where interestfor is native (Chrome / Edge 142+) it does nothing.
// npm install interestfor@latest  (the same command updates it to the newest version)
import "interestfor";

function Toolbar() {
  return (
    <div>
      <button interestfor="tip-bold" aria-label="Bold">
        <b>B</b>
      </button>
      <button interestfor="tip-italic" aria-label="Italic">
        <i>I</i>
      </button>
    </div>
  );
}

// any number of buttons can share one tooltip: it is placed next to the hovered one
export default function Example() {
  return (
    <>
      <Toolbar />
      <Toolbar />

      <span
        id="tip-bold"
        popover="hint"
        data-popover
        className="bottom gcp-tooltip"
      >
        Bold
      </span>
      <span
        id="tip-italic"
        popover="hint"
        data-popover
        className="bottom gcp-tooltip"
      >
        Italic
      </span>
    </>
  );
}
