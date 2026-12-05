import { useRef } from "react";

import toast from "../../../../skills/popover-api/toast.ts";
import type { ToastInstance } from "../../../../skills/popover-api/toast.ts";
import "../../../../skills/popover-api/toast.css";

export default function Instance() {
  const instance = useRef<ToastInstance>(null);

  return (
    <>
      <button
        id="toa-open"
        onClick={() => {
          instance.current?.close();

          instance.current = toast("I stay until <code>close()</code> is called", {
            timeout: 0,
            closeButton: false,
          });
        }}
      >
        open
      </button>
      <button
        id="toa-close"
        onClick={async () => {
          await instance.current?.close(); // resolved when the exit animation ends
        }}
      >
        instance.close()
      </button>
    </>
  );
}
