import "./popover-api/toast.css";
import {
  ToasterContextProvider,
  useToaster,
} from "./popover-api/ToasterContextProvider.tsx";
import { defaults } from "./popover-api/toast.js";

// every toaster of the page, below the props of the providers (built in: top-right, 5000 ms)
defaults.timeout = 6000;

// ---- main.tsx: props = defaults of the toasts of this provider (any option of show() + maxToasts)
// createRoot(root).render(
//   <ToasterContextProvider position="bottom-left" timeout={8000} maxToasts={3}>
//     <App />
//   </ToasterContextProvider>,
// );

// providers can be nested: a part of the application with its own defaults, useToaster() gives the closest
export function Alerts() {
  return (
    <ToasterContextProvider position="top" intent="warning">
      <DiskButton />
    </ToasterContextProvider>
  );
}

function DiskButton() {
  const { show } = useToaster();
  return (
    <button onClick={() => show({ message: "Disk almost full" })}>
      Check disk
    </button>
  );
}
