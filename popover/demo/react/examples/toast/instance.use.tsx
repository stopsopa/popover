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
export default function Upload() {
  const { show } = useToaster(); // also: dismiss(key), clear(), getToasts()

  async function upload() {
    // timeout: 0 - stays until dismissed
    const toast = show({ message: "Uploading...", timeout: 0 });

    await fetch("/api/upload", { method: "POST" });

    toast.update({ message: "Uploaded", intent: "success", timeout: 3000 }); // in place
    // toast.dismiss(); show({ key: "upload", ... }) again: updates the toast with that key
  }

  return <button onClick={upload}>Upload</button>;
}
