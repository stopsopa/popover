import { useState } from "react";

// PopoverModal.tsx + modal.js from the popover skill, copied to ./popover/
import { Modal } from "./popover/PopoverModal.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);

  // animation: "none" (default), "scale", "fade", "slide-up", "slide-down"
  return (
    <>
      <button onClick={() => setOpen(true)}>Open the modal</button>

      <Modal open={open} onClose={() => setOpen(false)} header="Hello" animation="slide-up">
        Content
      </Modal>
    </>
  );
}

// optional, in your css: how long it takes (default 0.25s), for one modal or for all
// popover-modal { --modal-duration: 0.4s; }
