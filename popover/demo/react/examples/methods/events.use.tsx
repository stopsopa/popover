import { useState } from "react";

// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button popoverTarget="my-popover">{open ? "Close" : "Open"}</button>

      {/* onBeforeToggle: before the change, onToggle: after. Both: e.oldState, e.newState */}
      <div
        id="my-popover"
        popover="auto"
        data-popover
        className="right"
        onToggle={(e) => setOpen(e.newState === "open")}
      >
        close me any way you like
      </div>
    </>
  );
}
