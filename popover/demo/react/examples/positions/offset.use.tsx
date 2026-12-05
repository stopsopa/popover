import type { CSSProperties } from "react";

// once per application (main.tsx): popover.css from the popover skill, copied to ./popover/
import "./popover/popover.css";

export default function Example() {
  return (
    <>
      <button popoverTarget="my-popover">anchor</button>

      <div
        id="my-popover"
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
