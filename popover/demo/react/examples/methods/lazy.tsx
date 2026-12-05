import { useState } from "react";

import "../../../../skills/popover-api/popover.css";

export default function Lazy() {
  const [content, setContent] = useState("");

  return (
    <>
      <button popoverTarget="met-lazy">What time is it?</button>

      <div
        id="met-lazy"
        popover="auto"
        data-popover
        className="right"
        onBeforeToggle={async (e) => {
          if (e.newState !== "open") return;
          setContent("loading...");
          await new Promise((resolve) => setTimeout(resolve, 700)); // stands for fetch()
          setContent(`It is ${new Date().toLocaleTimeString()}`);
        }}
      >
        {content}
      </div>
    </>
  );
}
