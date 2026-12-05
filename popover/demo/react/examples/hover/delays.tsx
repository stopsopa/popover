import "../../../../skills/popover-api/popover.css";
import "../../../../skills/popover-api/popover.ts";
import "interestfor"; // polyfill (npm install interestfor@latest), where interestfor is native it does nothing

export default function Delays() {
  return (
    <>
      <style>{`
        #hov-slow {
          interest-delay-start: 1s;
          interest-delay-end: 2s;
          /* the same for the polyfill, it reads custom properties */
          --interest-delay-start: 1s;
          --interest-delay-end: 2s;
        }
      `}</style>

      <button id="hov-slow" interestfor="hov-d1">
        interestfor
      </button>
      <button popoverTarget="hov-d2" data-popover-hover="1000:2000">
        data-popover-hover="1000:2000"
      </button>

      <div
        id="hov-d1"
        popover="auto"
        data-popover
        className="bottom"
        contentEditable="plaintext-only"
        suppressContentEditableWarning
      >
        1s to show, 2s to hide
      </div>
      <div
        id="hov-d2"
        popover="manual"
        data-popover
        className="bottom"
        contentEditable="plaintext-only"
        suppressContentEditableWarning
      >
        1s to show, 2s to hide
      </div>
    </>
  );
}
