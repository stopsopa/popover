import { useEffect, useRef } from "react";

export default function Methods() {
  const popover = useRef<HTMLDivElement>(null);

  // Alt + P
  useEffect(() => {
    function keydown(e: KeyboardEvent) {
      if (e.altKey && e.code === "KeyP") {
        popover.current!.togglePopover();
      }
    }
    document.addEventListener("keydown", keydown);
    return () => document.removeEventListener("keydown", keydown);
  }, []);

  return (
    <>
      <button id="met-show" onClick={() => popover.current!.showPopover()}>
        showPopover()
      </button>
      <button id="met-hide" onClick={() => popover.current!.hidePopover()}>
        hidePopover()
      </button>
      <button id="met-toggle" onClick={() => popover.current!.togglePopover()}>
        togglePopover()
      </button>

      <div ref={popover} id="met-pop" popover="manual">
        Opened from JavaScript
        <button popoverTarget="met-pop" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
