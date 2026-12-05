import { useState } from "react";

// once per application (main.tsx): popover.css from the popover skill, copied to ./popover/
import "./popover/popover.css";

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
