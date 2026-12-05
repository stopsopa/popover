import { useState } from "react";

import { Modal } from "../../../../skills/popover/PopoverModal.tsx";
import { useKnobs } from "../../knobs.tsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const knob = useKnobs();

  return (
    <>
      <button onClick={() => setOpen(true)}>Open the modal</button>

      <Modal
        className="gcp-css"
        animation="fade"
        id="mod-header"
        open={open}
        onClose={() => setOpen(false)}
        width="400px"
        closeButton={knob<boolean>("close")}
        // any node instead of text
        header={
          <>
            🛡️ <em>A very long title</em> which wraps to the next lines and
            leaves the place of the × button on the right alone
          </>
        }
        footer={<button className="secondary" onClick={() => setOpen(false)}>Close</button>}
      >
        <p>{`close-button="${knob<boolean>("close")}"`}</p>
      </Modal>
    </>
  );
}
