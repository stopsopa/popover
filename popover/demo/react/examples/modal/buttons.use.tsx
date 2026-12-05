import { useState } from "react";

// PopoverModal.tsx + modal.js from the popover skill, copied to ./popover/
import { Modal } from "./popover/PopoverModal.tsx";

export default function SaveChanges({ save }: { save: () => Promise<void> }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open the modal</button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        header="Save changes?"
        buttons="between" // "right" (default), "left", "center", "between"
        // any node: your buttons, your classes, text, links
        footer={
          <>
            <a href="/help">Help</a>
            <span>
              <button onClick={() => setOpen(false)}>Cancel</button>
              {/* a button closes the modal only when you tell it to */}
              <button
                className="primary"
                onClick={async () => {
                  await save();
                  setOpen(false);
                }}
              >
                Save
              </button>
            </span>
          </>
        }
      >
        Content
      </Modal>
    </>
  );
}
