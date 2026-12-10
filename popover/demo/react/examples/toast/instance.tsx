import { useToaster } from "../../../../skills/popover/ToasterContextProvider.tsx"; // the provider wraps the whole page: demo/react/main.tsx

export default function Instance() {
  const toaster = useToaster();

  return (
    <>
      {/* knob-if code=update() */}
      <button
        onClick={() => {
          // timeout: 0 - stays until dismissed
          const toast = toaster.show({
            message: "Uploading 0%",
            timeout: 0,
            closeButton: false,
          });

          let percent = 0;
          const timer = setInterval(() => {
            percent += 20;
            if (percent < 100) {
              // in place, no new toast
              toast.update({
                message: (
                  <>
                    Uploading <b>{percent}%</b>
                  </>
                ),
              });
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
        }}
      >
        upload
      </button>
      {/* knob-end */}
      {/* knob-if code=dismiss() */}
      <button
        onClick={() => {
          const toast = toaster.show({
            message: "Dismissed from code in 2 seconds",
            timeout: 0,
          });

          // animated, returns a promise
          setTimeout(() => toast.dismiss(), 2000);
        }}
      >
        show, then dismiss()
      </button>
      {/* knob-end */}
      {/* knob-if code=key */}
      {/* the same key: updates the toast which is on the screen instead of adding another one (press again) */}
      <button
        onClick={() =>
          toaster.show({
            key: "saved",
            message: `Saved at ${new Date().toLocaleTimeString()}, still one toast`,
          })
        }
      >
        save
      </button>
      {/* knob-end */}
      {/* knob-if code=3 toasts */}
      {/* three which stay, for clear() */}
      <button
        onClick={() =>
          [1, 2, 3].forEach((n) =>
            toaster.show({ message: `toast ${n}`, timeout: 0 }),
          )
        }
      >
        3 toasts
      </button>
      {/* knob-end */}
      {/* knob-if code=clear() */}
      {/* dismisses all toasts */}
      <button onClick={() => toaster.clear()}>clear()</button>
      {/* knob-end */}
      {/* knob-if code=getToasts() */}
      {/* the toasts which are on the screen */}
      <button
        onClick={() =>
          toaster.show({
            message: `getToasts(): ${toaster.getToasts().length} on the screen`,
          })
        }
      >
        getToasts()
      </button>
      {/* knob-end */}
    </>
  );
}
