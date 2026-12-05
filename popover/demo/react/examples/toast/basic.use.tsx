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
export default function Save() {
  const { show } = useToaster();

  // intent: "none" (default), "primary", "success", "warning", "danger"
  return (
    <button onClick={() => show({ message: "Saved", intent: "success" })}>
      Save
    </button>
  );
}
