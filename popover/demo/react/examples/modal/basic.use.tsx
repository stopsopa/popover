import { useState } from "react";

// PopoverModal.tsx + modal.js from the popover skill, copied to ./popover/. No stylesheet
import { Modal } from "./popover/PopoverModal.tsx";

export default function DeleteFile({ onDelete }: { onDelete: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Delete</button>

      {/* anywhere in the tree: it is rendered above the page, no portal needed */}
      <Modal
        open={open}
        onClose={() => setOpen(false)} // Esc, ×
        header="Delete the file?"
        footer={
          <>
            <button onClick={() => setOpen(false)}>Cancel</button>
            <button
              onClick={() => {
                onDelete();
                setOpen(false);
              }}
            >
              Delete
            </button>
          </>
        }
      >
        <p>This can not be undone.</p>
      </Modal>
    </>
  );
}
