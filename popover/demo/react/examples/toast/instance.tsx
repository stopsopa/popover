import { useEffect, useRef, useState } from "react";

import { useToaster } from "../../../../skills/popover-api/ToasterContextProvider.tsx"; // the provider wraps the whole page: demo/react/main.tsx
import type { ReactToastInstance } from "../../../../skills/popover-api/ToasterContextProvider.tsx";

export default function Instance() {
  const { show, clear, getToasts } = useToaster();
  const instance = useRef<ReactToastInstance | null>(null);
  const [uploading, setUploading] = useState(false);
  const [count, setCount] = useState(0);
  const clicks = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => setCount(getToasts().length), 300);
    return () => clearInterval(timer);
  }, [getToasts]);

  function upload() {
    instance.current?.dismiss();
    // timeout: 0 - stays until dismissed
    const toast = show({
      message: "Uploading 0%",
      timeout: 0,
      closeButton: false,
      onDismiss: () => setUploading(false),
    });
    instance.current = toast;
    setUploading(true);
    let percent = 0;
    const timer = setInterval(() => {
      percent += 20;
      if (percent < 100) {
        toast.update({
          message: (
            <>
              Uploading <b>{percent}%</b>
            </>
          ),
        }); // in place, no new toast
        return;
      }
      clearInterval(timer);
      toast.update({
        message: "Uploaded",
        intent: "success",
        timeout: 3000,
        closeButton: true,
      });
    }, 700);
  }

  return (
    <>
      <button onClick={upload}>upload</button>
      {/* animated, returns a promise */}
      <button disabled={!uploading} onClick={() => instance.current?.dismiss()}>
        instance.dismiss()
      </button>
      {/* three which stay, for clear() */}
      <button
        onClick={() =>
          [1, 2, 3].forEach((n) => show({ message: `toast ${n}`, timeout: 0 }))
        }
      >
        3 toasts
      </button>
      {/* the same key: updates the toast which is on the screen instead of adding another one */}
      <button
        onClick={() =>
          show({
            key: "clicks",
            message: `clicked ${++clicks.current} times, still one toast`,
          })
        }
      >
        key: "clicks"
      </button>
      <button onClick={() => clear()}>clear()</button>{" "}
      <span>getToasts(): {count}</span>
    </>
  );
}
