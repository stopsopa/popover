import { useToaster } from "../../../../skills/popover/ToasterContextProvider.tsx"; // the provider wraps the whole page: demo/react/main.tsx
import { useKnobs } from "../../knobs.tsx";

export default function Basic() {
  const { show } = useToaster();
  const knob = useKnobs();

  return (
    <button
      onClick={() =>
        show({
          message: `Intent: ${knob("intent")}`,
          intent: knob("intent"),
        })
      }
    >
      show()
    </button>
  );
}
