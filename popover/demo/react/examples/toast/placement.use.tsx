// ---- main.tsx: once, around the whole application. Props: defaults of all toasts (any option of show() + maxToasts)
import "./popover-api/toast.css";
import {
  ToasterContextProvider,
  useToaster,
} from "./popover-api/ToasterContextProvider.tsx"; // + toast.js next to it

// createRoot(document.getElementById("root")!).render(
//   <ToasterContextProvider position="top-right" timeout={5000}>
//     <App />
//   </ToasterContextProvider>,
// );

// ---- any component inside of it
export default function Notify() {
  const { show } = useToaster();

  // position: top-left, top, top-right (default), bottom-left, bottom, bottom-right
  // timeout: ms, 0 = until dismissed. Both win over the props of the provider
  return (
    <button
      onClick={() =>
        show({ message: "New message", position: "bottom", timeout: 10000 })
      }
    >
      Notify
    </button>
  );
}
