import { useState } from "react";

import { Modal } from "../../../../skills/popover/PopoverModal.tsx";

export default function Basic() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open the modal</button>

      {/* onClose: Esc or × asked to close it. It stays open until open is false */}
      <Modal
        className="gcp-css"
        animation="fade"
        id="mod-basic"
        open={open}
        onClose={() => setOpen(false)}
        header="Delete the file?"
        footer={
          <>
            <button className="secondary" onClick={() => setOpen(false)}>Cancel</button>
            <button className="secondary" onClick={() => setOpen(false)}>Delete</button>
          </>
        }
      >
        <p>
          Esc, × and the buttons below close it. A click on the dimmed page
          does not.
        </p>
      </Modal>
    </>
  );
}
