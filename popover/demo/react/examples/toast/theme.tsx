import {
  ToasterContextProvider,
  useToaster,
} from "../../../../skills/popover/ToasterContextProvider.tsx";
import type { Intent } from "../../../../skills/popover/ToasterContextProvider.tsx"; // useKnobs: the type is for the demo page only
import { useKnobs } from "../../knobs.tsx";

function Show() {
  const { show } = useToaster();
  const knob = useKnobs();

  return (
    <>
      {/* knob-if colors=of the theme */}
      <button
        onClick={() =>
          show({
            message: `Intent: ${knob("intent")}`,
            intent: knob<Intent>("intent"),
            action: { text: "Undo", onClick: () => {} },
          })
        }
      >
        show()
      </button>
      {/* knob-end */}
      {/* knob-if colors=own colors */}
      <button
        onClick={() =>
          show({
            message: `Intent: ${knob("intent")}`,
            intent: knob<Intent>("intent"),
            // single colors over the theme: any of background, color, border, action, hover, primary, success,
            // warning, danger, accent (custom properties --toast-<name> of toast.css)
            colors: {
              background: "#fff8e1",
              color: "#5d4037",
              border: "#ffe082",
              action: "#e65100",
              success: "#2e7d32",
            },
            action: { text: "Undo", onClick: () => {} },
          })
        }
      >
        show()
      </button>
      {/* knob-end */}
    </>
  );
}

// the theme of all toasts of this provider. Also: per toast show({ theme }),
// for every provider: import { defaults } from "toast.js"; defaults.theme = "dark"
export default function Theme() {
  const knob = useKnobs();
  return (
    <ToasterContextProvider theme={knob("theme")}>
      <Show />
    </ToasterContextProvider>
  );
}
