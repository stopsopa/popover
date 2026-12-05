import { useState } from "react";

// PopoverModal.tsx + modal.js from the popover skill, copied to ./popover/
import { Modal } from "./popover/PopoverModal.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);

  // width: "320px", "90%", "60rem", or a number (px). Default 500px.
  // Never wider than the window minus --modal-margin (24px)
  return (
    <>
      <button onClick={() => setOpen(true)}>Open the modal</button>

      <Modal open={open} onClose={() => setOpen(false)} header="Wide" width="90%">
        Content
      </Modal>
    </>
  );
}

// the default width of every modal, in your css (the prop wins):
// popover-modal { --modal-width: 640px; --modal-margin: 16px; }
