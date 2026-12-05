import type { CSSProperties } from "react";

import "../../../../skills/popover-api/popover.css";

export default function Offset() {
  return (
    <>
      <button popoverTarget="pos-off">anchor</button>

      <div
        id="pos-off"
        popover="auto"
        data-popover
        className="right"
        style={{ "--popover-offset": "30px" } as CSSProperties}
      >
        30px away
      </div>
    </>
  );
}
