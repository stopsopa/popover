import { useState } from "react";

import { Modal } from "../../../../skills/popover/PopoverModal.tsx";
import { useKnobs } from "../../knobs.tsx";

export default function Backdrop() {
  const [open, setOpen] = useState(false);
  const knob = useKnobs();

  return (
    <>
      {/* toggle: with backdrop={false} this button stays clickable while the modal is open */}
      <button onClick={() => setOpen((open) => !open)}>Toggle the modal</button>

      <Modal
        className="gcp-css"
        animation="fade"
        id="mod-backdrop"
        open={open}
        onClose={() => setOpen(false)}
        header="Backdrop"
        width="360px"
        backdrop={knob<boolean>("backdrop")}
        lightDismiss={knob<boolean>("dismiss")}
        footer={<button className="secondary" onClick={() => setOpen(false)}>Close</button>}
      >
        <p>backdrop: the page behind is dimmed, blurred and blocked.</p>
        <p>light-dismiss: a click on the backdrop closes the modal.</p>
      </Modal>
    </>
  );
}
