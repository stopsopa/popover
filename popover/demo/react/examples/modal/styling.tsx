import { useState } from "react";

import { Modal } from "../../../../skills/popover/PopoverModal.tsx";

export default function Styling() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <style>{`
        /* reaches only YOUR content. The structure of the modal (shadow DOM) is out of reach */
        #mod-style div,
        #mod-style button {
          outline: 2px dashed red;
        }

        /* door 1: custom properties, on one modal or on any parent (:root = all modals) */
        #mod-style {
          --modal-background: #202124;
          --modal-color: #e8eaed;
          --modal-border: #5f6368;
          --modal-radius: 20px;
          --modal-padding: 32px;
          --modal-backdrop: rgb(26 115 232 / 0.3);
          --modal-blur: 10px;
          --modal-duration: 0.5s;
        }

        /* door 2: parts - dialog, header, close, body, footer, backdrop */
        #mod-style::part(header) {
          border-bottom: 0;
          font-family: Georgia, serif;
          font-size: 24px;
        }
        #mod-style::part(close):hover {
          color: #f28b82;
        }
      `}</style>

      <button onClick={() => setOpen(true)}>Open the modal</button>

      <Modal
        className="gcp-css"
        id="mod-style"
        open={open}
        onClose={() => setOpen(false)}
        header="Dark, round, slow"
        animation="scale"
        footer={<button className="secondary" onClick={() => setOpen(false)}>Close</button>}
      >
        <div>My content: styled by the css of the page, as always.</div>
      </Modal>
    </>
  );
}
