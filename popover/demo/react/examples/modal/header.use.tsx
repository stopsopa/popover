import { useState } from "react";

// PopoverModal.tsx + modal.js from the popover skill, copied to ./popover/
import { Modal } from "./popover/PopoverModal.tsx";

export default function Example() {
  const [open, setOpen] = useState<"simple" | "rich" | "bare" | null>(null);
  const close = () => setOpen(null);
  const ok = <button onClick={close}>OK</button>;

  return (
    <>
      <button onClick={() => setOpen("simple")}>Text</button>
      <button onClick={() => setOpen("rich")}>Markup, no ×</button>
      <button onClick={() => setOpen("bare")}>No header</button>

      {/* text */}
      <Modal open={open === "simple"} onClose={close} header="Settings">
        Content
      </Modal>

      {/* any node. closeButton={false}: no ×, Esc and your buttons still close it */}
      <Modal
        open={open === "rich"}
        onClose={close}
        closeButton={false}
        header={
          <>
            🛡️ <em>Security</em> check
          </>
        }
        footer={ok}
      >
        Content
      </Modal>

      {/* no header prop: no header bar */}
      <Modal open={open === "bare"} onClose={close} footer={ok}>
        Only content
      </Modal>
    </>
  );
}
