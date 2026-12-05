// GENERATED from toast.ts by popover/scripts/transpile.ts - do not edit, edit the .ts file
/**
 * toast.ts (toast.js) + toast.css - small toast component built on the Popover API.
 *
 *   <link rel="stylesheet" href="toast.css" />
 *
 *   import toast from "./toast.js";
 *
 *   toast("Saved");
 *
 *   const instance = toast("<b>Upload</b> failed", { type: "error", timeout: 0 }); // 0: stays until closed
 *
 *   instance.close(); // with animation, returns a promise resolved when the toast is gone
 *
 *   toast.defaults.timeout = 5000; // global defaults, for every toast created later
 *
 * How it uses the Popover API: all toasts live in one container with popover="manual":
 * - "manual": no light dismiss, Esc doesn't close it and it doesn't close other popovers
 * - top layer: toasts are above everything, <dialog> and other popovers included, no z-index
 * The container is shown with the first toast and hidden with the last one.
 *
 * A string is inserted as HTML: never pass text from the user that way. Give it a Node instead:
 *   toast(document.createTextNode(userInput));
 */
export type ToastOptions = {
    /** milliseconds after which the toast closes itself. 0: only close() / the close button. Default 3000 */
    timeout?: number;
    /** changes only the look (class toast-<type>). Default "info" */
    type?: "info" | "success" | "warning" | "error";
    /** render the "×" button. Default true */
    closeButton?: boolean;
};
export type ToastInstance = {
    element: HTMLElement;
    /** closes with animation. Safe to call many times */
    close: () => Promise<void>;
};
declare function toast(message: string | Node, options?: ToastOptions): ToastInstance;
declare namespace toast {
    var defaults: Required<ToastOptions>;
}
export default toast;
