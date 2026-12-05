import { useState } from "react";

import { Modal } from "../../../../skills/popover/PopoverModal.tsx";

export default function Scroll() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(2);

  // more content than the window is high: the content scrolls, header and footer stay
  return (
    <>
      <button onClick={() => setOpen(true)}>Open the modal</button>

      <Modal
        className="gcp-css"
        animation="fade"
        id="mod-scroll"
        open={open}
        onClose={() => setOpen(false)}
        header="Terms of service"
        width="460px"
        footer={
          <>
            <span id="mod-scroll-count">{count} paragraphs</span>
            <button className="secondary" id="mod-scroll-add" onClick={() => setCount(count + 3)}>
              Add 3 paragraphs
            </button>
            <button className="secondary" onClick={() => setOpen(false)}>Close</button>
          </>
        }
      >
        <div id="mod-scroll-text">
          {Array.from({ length: count }, (_, i) => (
            <p key={i}>
              Paragraph {i + 1}: Lorem ipsum dolor sit amet, consectetur
              adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua.
            </p>
          ))}
        </div>
      </Modal>
    </>
  );
}
