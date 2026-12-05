import { useState } from "react";

import "../../../../skills/popover-api/popover.css";

export default function Events() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<string[]>([]);

  return (
    <>
      <button popoverTarget="met-ev">
        {open ? "Close the popover" : "Open the popover"}
      </button>

      <div
        id="met-ev"
        popover="auto"
        data-popover
        className="right"
        onBeforeToggle={(e) => {
          const line = `beforetoggle  ${e.oldState} -> ${e.newState}`;
          setLog((log) => [line, ...log]);
        }}
        onToggle={(e) => {
          const line = `toggle        ${e.oldState} -> ${e.newState}`;
          setLog((log) => [line, ...log]);
          setOpen(e.newState === "open");
        }}
      >
        close me any way you like
      </div>

      <pre className="log">{log.join("\n")}</pre>
    </>
  );
}
