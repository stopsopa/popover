import "../../../../lib/popover.css";
import "../../../../lib/popover.ts";

export default function SideBySide() {
  return (
    <>
      <button interestfor="hov-a">interestfor</button>
      <button popoverTarget="hov-b" data-popover-hover>
        data-popover-hover
      </button>

      <div id="hov-a" popover="auto" data-popover className="bottom">
        native, <a href="#side-by-side">a link</a>
        <button popoverTarget="hov-a" popoverTargetAction="hide">
          Close
        </button>
      </div>
      <div id="hov-b" popover="manual" data-popover className="bottom">
        popover.js, <a href="#side-by-side">a link</a>
        <button popoverTarget="hov-b" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
