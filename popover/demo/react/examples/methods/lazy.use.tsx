import { useState } from "react";

// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";

export default function Example() {
  const [text, setText] = useState("");

  return (
    <>
      <button popoverTarget="my-popover">Details</button>

      {/* onBeforeToggle: runs before the popover is rendered */}
      <div
        id="my-popover"
        popover="auto"
        data-popover
        className="right"
        onBeforeToggle={async (e) => {
          if (e.newState !== "open") return;
          setText("loading...");
          const response = await fetch("/api/details");
          setText(await response.text());
        }}
      >
        {text}
      </div>
    </>
  );
}
