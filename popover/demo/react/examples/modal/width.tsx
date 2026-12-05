import { useState } from "react";

import { Modal } from "../../../../skills/popover/PopoverModal.tsx";
import { useKnobs } from "../../knobs.tsx";

export default function Width() {
  const [open, setOpen] = useState(false);
  const knob = useKnobs();

  return (
    <>
      <button onClick={() => setOpen(true)}>Open the modal</button>

      <Modal
        className="gcp-css"
        animation="fade"
        id="mod-width"
        open={open}
        onClose={() => setOpen(false)}
        header="Width"
        width={knob("width")}
        footer={<button className="secondary" onClick={() => setOpen(false)}>Close</button>}
      >
        <p>
          {`width="${knob("width")}"`}: any css length. Percents are of the
          window. It is never wider than the window minus a margin.
        </p>
      </Modal>
    </>
  );
}
