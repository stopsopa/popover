import "../../../../skills/popover-api/popover.css";
import "../../../../skills/popover-api/popover.ts";
import "interestfor"; // polyfill (npm install interestfor@latest), where interestfor is native it does nothing

export default function SideBySide() {
  return (
    <>
      <button interestfor="hov-a">interestfor</button>
      <button popoverTarget="hov-b" data-popover-hover>
        data-popover-hover
      </button>

      <div id="hov-a" popover="auto" data-popover className="bottom">
        <span contentEditable="plaintext-only" suppressContentEditableWarning>
          native
        </span>
        , <a href="#side-by-side">a link</a>
        <button popoverTarget="hov-a" popoverTargetAction="hide">
          Close
        </button>
      </div>
      <div id="hov-b" popover="manual" data-popover className="bottom">
        <span contentEditable="plaintext-only" suppressContentEditableWarning>
          popover.js
        </span>
        , <a href="#side-by-side">a link</a>
        <button popoverTarget="hov-b" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
