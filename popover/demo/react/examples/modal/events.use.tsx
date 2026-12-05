import { useState } from "react";

// PopoverModal.tsx + modal.js from the popover skill, copied to ./popover/
import { Modal } from "./popover/PopoverModal.tsx";

export default function EditProfile({ save }: { save: (bio: string) => void }) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState("");
  const [bio, setBio] = useState("");

  return (
    <>
      <button onClick={() => setOpen(true)}>Edit profile</button>

      <Modal
        open={open}
        header="Edit profile"
        lightDismiss
        // Esc, × and the backdrop ask first: reason = "escape" | "close-button" | "backdrop".
        // The modal closes only when open becomes false: not setting it = refused
        onClose={() => {
          if (bio === saved || confirm("Discard the changes?")) {
            setBio(saved);
            setOpen(false);
          }
        }}
        // after it opened / closed, whatever did it
        onToggle={(open) => console.log(open ? "opened" : "closed")}
        footer={
          <button
            onClick={() => {
              save(bio);
              setSaved(bio);
              setOpen(false); // does not ask
            }}
          >
            Save
          </button>
        }
      >
        <textarea value={bio} onChange={(event) => setBio(event.target.value)} />
      </Modal>
    </>
  );
}

// The element itself, e.g. to open it without state: <Modal ref={modal}> + modal.current.show(),
// or <Modal id="editor"> + <button popoverTarget="editor">
