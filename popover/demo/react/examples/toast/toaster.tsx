// knob-if code=defaults of a toaster
import { ToasterContextProvider } from "../../../../skills/popover/ToasterContextProvider.tsx";
// knob-end
// knob-if code=defaults of all toasters
import { defaults } from "../../../../skills/popover/toast.js";
// knob-end
import { useToaster } from "../../../../skills/popover/ToasterContextProvider.tsx";

// knob-if code=defaults of a toaster
function Show() {
  // the closest provider: the one below, not the one of the page
  const { show } = useToaster();

  // bottom-left, 8 s, at most 3 at once: the oldest goes, so "toast 1" is not there
  return (
    <button
      onClick={() =>
        [1, 2, 3, 4].forEach((n) =>
          show({ message: `toast ${n} of the nested provider` }),
        )
      }
    >
      show()
    </button>
  );
}

// a provider with its own defaults (they can be nested): any option of show() + maxToasts as props
export function Toaster() {
  return (
    <ToasterContextProvider position="bottom-left" timeout={8000} maxToasts={3}>
      <Show />
    </ToasterContextProvider>
  );
}
// knob-end
// knob-if code=defaults of all toasters
export function ChangeDefaults() {
  const { show } = useToaster(); // the provider of the page: demo/react/main.tsx

  // the module defaults: below the props of every provider (built in: top-right, 5000 ms, intent "none")
  return (
    <button
      onClick={() => {
        defaults.intent = "primary";
        show({
          message:
            'defaults.intent = "primary": used by every toaster which does not set its own',
        });
      }}
    >
      change defaults of all toasters
    </button>
  );
}
// knob-end
// knob-hide
// the demo page runs both, a press of a button on the left clicks the one of the chosen code

export default function Both() {
  return (
    <>
      <Toaster />
      <ChangeDefaults />
    </>
  );
}
// knob-end
