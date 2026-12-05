// ---- main.tsx: the theme of all toasts as a prop of the provider:
// light (default), dark, auto (as the system), tinted, accent, brand, or your own (.toast[data-theme="mine"] in css)
import "./popover-api/toast.css";
import {
  ToasterContextProvider,
  useToaster,
} from "./popover-api/ToasterContextProvider.tsx"; // + toast.js next to it

// createRoot(document.getElementById("root")!).render(
//   <ToasterContextProvider theme="dark" colors={{ action: "#e37400" }}>
//     <App />
//   </ToasterContextProvider>,
// );

// ---- any component inside of it
export default function Save() {
  const { show } = useToaster();

  return (
    <button
      onClick={() => {
        show({ message: "Saved", intent: "success" });
        show({ message: "One toast in its own look", theme: "tinted" }); // per toast
        show({
          message: "Single colors over the theme",
          colors: { background: "#fff", action: "#e37400" },
        });
      }}
    >
      Save
    </button>
  );
}
