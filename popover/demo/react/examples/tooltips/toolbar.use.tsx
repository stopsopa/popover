// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React

// interestfor: native in Chrome / Edge 142+, the polyfill for the other browsers (once, in main.tsx)
if (!("interestForElement" in HTMLButtonElement.prototype)) {
  import(/* @vite-ignore */ "https://esm.sh/interestfor");
}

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

      <span id="tip-bold" popover="hint" data-popover className="bottom">
        Bold
      </span>
      <span id="tip-italic" popover="hint" data-popover className="bottom">
        Italic
      </span>
    </>
  );
}
