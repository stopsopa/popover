// once per application: toast.css + toast.js from the popover-api skill, copied to ./popover-api/
import "./popover-api/toast.css";
import toast from "./popover-api/toast.js";

// once, at the start of the application (main.tsx): used by every toast() which does not give them
toast.defaults.timeout = 5000;
toast.defaults.closeButton = false;

export default function Example() {
  return <button onClick={() => toast("Welcome back")}>toast()</button>;
}
