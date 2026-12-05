import { useRef } from "react";

import "../../../../skills/popover-api/popover.css";

export default function Source() {
  const popover = useRef<HTMLDivElement>(null);

  return (
    <>
      <div
        id="met-any"
        className="target"
        onClick={(e) =>
          popover.current!.togglePopover({ source: e.currentTarget })
        }
      >
        a div, click me
      </div>

      <div
        ref={popover}
        id="met-src"
        popover="manual"
        data-popover
        className="right"
      >
        anchored to the div
      </div>
    </>
  );
}
