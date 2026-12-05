import { useEffect, useRef } from "react";

// nothing to import: native popover attributes, React passes them to the DOM

export default function Example() {
  const popover = useRef<HTMLDivElement>(null);

  // also: hidePopover(), togglePopover()
  useEffect(() => {
    const keydown = (e: KeyboardEvent) => {
      if (e.altKey && e.code === "KeyP") {
        popover.current!.togglePopover();
      }
    };
    document.addEventListener("keydown", keydown);
    return () => document.removeEventListener("keydown", keydown);
  }, []);

  return (
    <>
      <button onClick={() => popover.current!.showPopover()}>open</button>

      <div ref={popover} id="my-popover" popover="manual">
        Opened from JavaScript
        <button popoverTarget="my-popover" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
