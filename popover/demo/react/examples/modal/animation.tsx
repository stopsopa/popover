import { useState } from "react";

import { Modal } from "../../../../skills/popover/PopoverModal.tsx";
import type { ModalAnimation } from "../../../../skills/popover/PopoverModal.tsx";
import { useKnobs } from "../../knobs.tsx";

export default function Animation() {
  const [open, setOpen] = useState(false);
  const knob = useKnobs();

  return (
    <>
      <button onClick={() => setOpen(true)}>Open the modal</button>

      <Modal
        className="gcp-css"
        id="mod-anim"
        open={open}
        onClose={() => setOpen(false)}
        header="Animation"
        width="360px"
        animation={knob<ModalAnimation>("animation")}
        footer={<button className="secondary" onClick={() => setOpen(false)}>Close</button>}
      >
        <p>{`animation="${knob("animation")}"`}: the same way in and out.</p>
      </Modal>
    </>
  );
}
