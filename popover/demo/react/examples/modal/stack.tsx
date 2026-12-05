import { useState } from "react";

import "../../../../skills/popover/popover.css";
import { Modal } from "../../../../skills/popover/PopoverModal.tsx";

export default function Stack() {
  const [first, setFirst] = useState(false);
  const [second, setSecond] = useState(false);

  return (
    <>
      <button onClick={() => setFirst(true)}>Open the modal</button>

      <Modal
        className="gcp-css"
        animation="fade"
        id="mod-first"
        open={first}
        onClose={() => setFirst(false)}
        header="Edit the file"
        footer={
          <>
            {/* a modal opened from a modal: above it */}
            <button className="secondary" onClick={() => setSecond(true)}>Delete ...</button>
            <button className="secondary" onClick={() => setFirst(false)}>Close</button>
          </>
        }
      >
        {/* a popover inside of a modal: positioned by popover.css, Esc closes it before the modal */}
        <button popoverTarget="mod-menu">More actions</button>
        <div id="mod-menu" popover="auto" data-popover className="bottom-left">
          A dropdown inside of the modal
        </div>
      </Modal>

      <Modal
        className="gcp-css"
        id="mod-second"
        open={second}
        onClose={() => setSecond(false)}
        header="Are you sure?"
        width="320px"
        animation="slide-down"
        footer={
          <>
            <button className="secondary" onClick={() => setSecond(false)}>No</button>
            <button className="secondary" onClick={() => setSecond(false)}>Yes</button>
          </>
        }
      >
        <p>Esc closes only this one.</p>
      </Modal>
    </>
  );
}
