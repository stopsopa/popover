import { useToaster } from "../../../../skills/popover-api/ToasterContextProvider.tsx"; // the provider wraps the whole page: demo/react/main.tsx
import type { Position } from "../../../../skills/popover-api/toast.js";
import { useKnobs } from "../../knobs.tsx";

export default function Placement() {
  const { show } = useToaster();
  const knob = useKnobs();

  // per toast: position and timeout win over the props of the provider (the radios above write them here)
  return (
    <button
      onClick={() =>
        show({
          message: "Placed by its options",
          position: knob<Position>("position"),
          timeout: knob<number>("timeout"),
        })
      }
    >
      show()
    </button>
  );
}
