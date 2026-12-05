// once per application: toast.css + toast.js from the popover-api skill, copied to ./popover-api/
import "./popover-api/toast.css";
import toast from "./popover-api/toast.js";

async function upload() {
  // timeout: 0 - stays until close() is called
  const instance = toast("Uploading...", { timeout: 0, closeButton: false });

  await new Promise((resolve) => setTimeout(resolve, 2000)); // the upload

  await instance.close(); // resolved when the exit animation ends
  toast("Uploaded", { type: "success" });
}

export default function Example() {
  return <button onClick={upload}>Upload</button>;
}
