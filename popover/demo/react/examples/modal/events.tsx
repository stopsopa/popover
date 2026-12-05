import { useRef, useState } from "react";

import { Modal } from "../../../../skills/popover/PopoverModal.tsx";
import type { ModalElement } from "../../../../skills/popover/PopoverModal.tsx";

export default function Events() {
  const [open, setOpen] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [log, setLog] = useState("events:");

  // the element, when needed: ref.current.show(), close(), toggle(), open
  const modal = useRef<ModalElement>(null);

  return (
    <>
      <button id="mod-ev-show" onClick={() => setOpen(true)}>
        Open from code
      </button>
      <pre id="mod-ev-log">{log}</pre>

      <Modal
        className="gcp-css"
        animation="fade"
        id="mod-ev"
        ref={modal}
        open={open}
        header="Edit profile"
        width="420px"
        lightDismiss
        // Esc, × and the backdrop ask first. reason: "escape" | "close-button" | "backdrop"
        onClose={(reason) => {
          setLog((log) => `${log}\nclose: ${reason}${dirty ? " (refused)" : ""}`);
          if (!dirty) setOpen(false); // not closed here: stays open
        }}
        // after it opened / closed, whatever did it
        onToggle={(open) => {
          setLog((log) => `${log}\ntoggle: ${open ? "open" : "closed"}`);
        }}
        footer={
          // open = false does not ask: no onClose
          <button className="secondary" id="mod-ev-close" onClick={() => setOpen(false)}>
            Close from code
          </button>
        }
      >
        <label>
          <input
            type="checkbox"
            id="mod-ev-dirty"
            checked={dirty}
            onChange={(event) => setDirty(event.target.checked)}
          />{" "}
          unsaved changes: Esc, × and the backdrop are refused
        </label>
      </Modal>
    </>
  );
}
