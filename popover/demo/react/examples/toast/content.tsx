import { useToaster } from "../../../../skills/popover/ToasterContextProvider.tsx"; // the provider wraps the whole page: demo/react/main.tsx

export default function Content() {
  const { show } = useToaster();

  return (
    <>
      {/* knob-if content=text */}
      {/* message as a string: text, never interpreted as HTML */}
      <button
        onClick={() =>
          show({ message: "<b>not bold</b>: text is shown as it is" })
        }
      >
        show()
      </button>
      {/* knob-end */}

      {/* knob-if content=HTML */}
      {/* html: markup */}
      <button
        onClick={() =>
          show({
            html: 'Saved to <b>reports/2026.pdf</b>, <a href="#content">open</a>',
            intent: "success",
          })
        }
      >
        show()
      </button>
      {/* knob-end */}

      {/* knob-if content=your own buttons */}
      {/* message: any React node, rendered with a portal: context and handlers work */}
      <button
        onClick={() => {
          const toast = show({
            intent: "warning",
            timeout: 0,
            message: (
              <div>
                Your session expires in 5 minutes{" "}
                <button
                  onClick={() =>
                    toast.update({
                      message: "Session extended",
                      intent: "success",
                      timeout: 3000,
                    })
                  }
                >
                  Extend
                </button>{" "}
                <button onClick={() => toast.dismiss()}>Sign out</button>
              </div>
            ),
          });
        }}
      >
        show()
      </button>
      {/* knob-end */}

      {/* knob-if content=action */}
      {/* action: a button on the right, dismisses the toast after onClick (dismiss: false keeps it) */}
      <button
        onClick={() =>
          show({
            message: "3 files deleted",
            action: { text: "Undo", onClick: () => console.log("Undo clicked") },
            onDismiss: (expired) =>
              console.log(`dismissed, expired: ${expired}`),
          })
        }
      >
        show()
      </button>
      {/* knob-end */}

      {/* knob-if content=a long message */}
      {/* a long message wraps */}
      <button
        onClick={() =>
          show({
            message:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut eu arcu tempus, aliquam neque vitae, tempus lacus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
            intent: "primary",
          })
        }
      >
        show()
      </button>
      {/* knob-end */}
    </>
  );
}
