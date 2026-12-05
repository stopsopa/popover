// once per application: toast.css + toast.js from the popover-api skill, copied to ./popover-api/
import "./popover-api/toast.css";
import toast from "./popover-api/toast.js";

// type: "info" (default), "success", "warning", "error". A string is inserted as HTML
export default function Example() {
  return <button onClick={() => toast("Saved <b>successfully</b>", { type: "success" })}>Save</button>;
}
