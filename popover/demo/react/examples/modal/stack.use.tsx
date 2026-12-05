import { useState } from "react";

// popover.css (for the dropdown), PopoverModal.tsx + modal.js from the popover skill, copied to ./popover/
import "./popover/popover.css";
import { Modal } from "./popover/PopoverModal.tsx";

export default function EditFile({ remove }: { remove: () => void }) {
  const [edit, setEdit] = useState(false);
  const [confirm, setConfirm] = useState(false);

  return (
    <>
      <button onClick={() => setEdit(true)}>Edit</button>

      <Modal
        open={edit}
        onClose={() => setEdit(false)}
        header="Edit the file"
        footer={<button onClick={() => setConfirm(true)}>Delete ...</button>}
      >
        {/* popovers inside work as everywhere */}
        <button popoverTarget="actions">More actions</button>
        <div id="actions" popover="auto" data-popover className="bottom-left">
          ...
        </div>
      </Modal>

      {/* after the first one, not inside of it. Esc closes the one opened last */}
      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        header="Are you sure?"
        width="320px"
        footer={
          <>
            <button onClick={() => setConfirm(false)}>No</button>
            <button
              onClick={() => {
                remove();
                setConfirm(false);
                setEdit(false);
              }}
            >
              Yes
            </button>
          </>
        }
      />
    </>
  );
}
