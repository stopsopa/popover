import { useRef } from "react";

// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";

export default function Example() {
  const popover = useRef<HTMLDivElement>(null);

  return (
    <>
      {/* source: the element popover.css places the popover against */}
      <div
        onClick={(e) =>
          popover.current!.togglePopover({ source: e.currentTarget })
        }
      >
        a div, click me
      </div>

      <div ref={popover} popover="manual" data-popover className="right">
        anchored to the div
      </div>
    </>
  );
}
