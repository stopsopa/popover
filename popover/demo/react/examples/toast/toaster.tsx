import {
  ToasterContextProvider,
  useToaster,
} from "../../../../skills/popover-api/ToasterContextProvider.tsx";
import { defaults } from "../../../../skills/popover-api/toast.js";

let n = 0;

function Buttons() {
  // the closest provider: the one below, not the one of the page
  const { show } = useToaster();

  return (
    <>
      {/* bottom-left, 8 s, at most 3 at once: the oldest goes */}
      <button
        onClick={() => show({ message: `toast ${++n} of the nested provider` })}
      >
        show()
      </button>

      {/* the module defaults: below the props of every provider (built in: top-right, 5000 ms, intent "none") */}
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
    </>
  );
}

// a provider with its own defaults (they can be nested): any option of show() + maxToasts as props
export default function Toaster() {
  return (
    <ToasterContextProvider position="bottom-left" timeout={8000} maxToasts={3}>
      <Buttons />
    </ToasterContextProvider>
  );
}
