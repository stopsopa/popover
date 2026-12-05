import { useState } from "react";

// PopoverModal.tsx + modal.js from the popover skill, copied to ./popover/. No stylesheet to import
import { Modal } from "./popover/PopoverModal.tsx";

/*
  In your css. All modals of the application (one modal: give it an id or className):

  :root {
    --modal-background: #fff;
    --modal-color: #202124;
    --modal-border: #dadce0;
    --modal-radius: 8px;
    --modal-shadow: 0 24px 38px 3px rgb(0 0 0 / 0.14);
    --modal-padding: 16px 24px;             around the content
    --modal-width: 500px;                   default of the width prop
    --modal-margin: 24px;                   kept free around the modal
    --modal-backdrop: rgb(32 33 36 / 0.5);
    --modal-blur: 3px;                      0px: no blur
    --modal-duration: 0.25s;
  }

  What the properties do not cover: parts - dialog, header, close, body, footer, backdrop

  popover-modal::part(header) { font-size: 20px; }
  .wizard::part(footer) { background: #f8f9fa; }
*/
export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open the modal</button>

      <Modal className="wizard" open={open} onClose={() => setOpen(false)} header="Styled">
        Content
      </Modal>
    </>
  );
}
