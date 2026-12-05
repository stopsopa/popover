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
export default function Delete() {
  const { show } = useToaster();

  function remove() {
    // message: text, any React node (context and handlers work), or html: markup
    show({
      message: "3 files deleted",
      // buttons on the right; dismiss the toast after onClick (dismiss: false keeps it)
      action: { text: "Undo", onClick: () => console.log("undo") },
    });

    const toast = show({
      intent: "warning",
      timeout: 0,
      message: (
        <>
          Session expires soon{" "}
          <button onClick={() => toast.dismiss()}>Extend</button>
        </>
      ),
    });
  }

  return <button onClick={remove}>Delete</button>;
}
