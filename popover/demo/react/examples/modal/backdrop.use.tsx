import { useState } from "react";

// PopoverModal.tsx + modal.js from the popover skill, copied to ./popover/
import { Modal } from "./popover/PopoverModal.tsx";

export default function Example() {
  const [open, setOpen] = useState<"blocking" | "dismissible" | "panel" | null>(null);
  const close = () => setOpen(null);

  return (
    <>
      <button onClick={() => setOpen("blocking")}>Blocking (default)</button>
      <button onClick={() => setOpen("dismissible")}>Click outside closes</button>
      <button onClick={() => setOpen("panel")}>No backdrop</button>

      {/* default: backdrop on, a click on it does nothing */}
      <Modal open={open === "blocking"} onClose={close} header="Blocking">
        Only Esc, × or a button closes it.
      </Modal>

      {/* lightDismiss: a click on the backdrop calls onClose("backdrop") */}
      <Modal open={open === "dismissible"} onClose={close} header="Dismissible" lightDismiss>
        Click outside to close.
      </Modal>

      {/* backdrop={false}: no layer, the page behind stays usable */}
      <Modal open={open === "panel"} onClose={close} header="Panel" backdrop={false}>
        The page behind can be clicked.
      </Modal>
    </>
  );
}
