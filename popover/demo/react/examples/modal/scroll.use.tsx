import { useState } from "react";
import type { ReactNode } from "react";

// PopoverModal.tsx + modal.js from the popover skill, copied to ./popover/
import { Modal } from "./popover/PopoverModal.tsx";

export default function Terms({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  // nothing to set: content higher than the window scrolls, header and footer stay in place
  return (
    <>
      <button onClick={() => setOpen(true)}>Terms of service</button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        header="Terms of service"
        footer={<button onClick={() => setOpen(false)}>Close</button>}
        // optional: the space around the content (default 16px 24px)
        style={{ "--modal-padding": "24px" } as React.CSSProperties}
      >
        {children}
      </Modal>
    </>
  );
}
