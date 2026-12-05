import { useState } from "react";

import { Modal } from "../../../../skills/popover/PopoverModal.tsx";
import type { ModalButtons } from "../../../../skills/popover/PopoverModal.tsx";
import { useKnobs } from "../../knobs.tsx";

export default function Buttons() {
  const [open, setOpen] = useState(false);
  const knob = useKnobs();

  return (
    <>
      <button onClick={() => setOpen(true)}>Open the modal</button>

      <Modal
        className="gcp-css"
        animation="fade"
        id="mod-buttons"
        open={open}
        onClose={() => setOpen(false)}
        header="Import contacts"
        buttons={knob<ModalButtons>("buttons")}
        footer={
          <>
            <span>Step 2 of 3</span>
            {/* one element = one group: "between" puts the text on the left and the group on the right */}
            <span>
              {/* no handler which closes: this button does not close the modal */}
              <button className="secondary">Back</button>{" "}
              <button className="secondary" onClick={() => setOpen(false)}>Cancel</button>{" "}
              <button className="secondary" onClick={() => setOpen(false)}>Next</button>
            </span>
          </>
        }
      >
        <p>
          {`buttons="${knob("buttons")}"`}. Everything in the footer prop goes
          to the footer, in the order written.
        </p>
      </Modal>
    </>
  );
}
