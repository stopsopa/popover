import {
  ToasterContextProvider,
  useToaster,
} from "../../../../skills/popover-api/ToasterContextProvider.tsx";
import type { Intent } from "../../../../skills/popover-api/ToasterContextProvider.tsx";
import { useKnobs } from "../../knobs.tsx";

const intents: Intent[] = ["none", "primary", "success", "warning", "danger"];

function Buttons() {
  const { show } = useToaster();

  return (
    <>
      {intents.map((intent) => (
        <button
          key={intent}
          onClick={() =>
            show({
              message: `Intent: ${intent}`,
              intent,
              action: { text: "Undo", onClick: () => {} },
            })
          }
        >
          {intent}
        </button>
      ))}
      {/* single colors over the theme: any of background, color, border, action, hover, primary, success,
          warning, danger, accent (custom properties --toast-<name> of toast.css) */}
      <button
        onClick={() =>
          show({
            message: "Colors of your brand",
            intent: "success",
            colors: {
              background: "#fff8e1",
              color: "#5d4037",
              border: "#ffe082",
              action: "#e65100",
              success: "#2e7d32",
            },
            action: { text: "Got it", onClick: () => {} },
          })
        }
      >
        own colors
      </button>
    </>
  );
}

// the theme of all toasts of this provider (the radios above write it here). Also: per toast show({ theme }),
// for every provider: import { defaults } from "toast.js"; defaults.theme = "dark"
export default function Theme() {
  const knob = useKnobs();

  return (
    <ToasterContextProvider theme={knob("theme")} position="bottom-right">
      <Buttons />
    </ToasterContextProvider>
  );
}
