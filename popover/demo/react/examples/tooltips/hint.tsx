import "../../../../skills/popover/popover.css";
import "../../../../gcp-css.css"; // class gcp-tooltip: the dark look of a tooltip (https://github.com/stopsopa/gcp-css)
import "interestfor"; // polyfill (npm install interestfor@latest), where interestfor is native it does nothing

export default function Hint() {
  return (
    <>
      <button popoverTarget="tip-panel">1. open a popover</button>
      <button interestfor="tip-auto">2a. tooltip: popover</button>
      <button interestfor="tip-hint">2b. tooltip: popover="hint"</button>

      <div id="tip-panel" popover="auto" data-popover className="bottom-left">
        popover (auto): now hover 2a and 2b
      </div>

      <span id="tip-auto" popover="auto" data-popover className="gcp-tooltip">
        auto: I have closed the other popover
      </span>
      <span id="tip-hint" popover="hint" data-popover className="gcp-tooltip">
        hint: the other popover stays open
      </span>
    </>
  );
}
