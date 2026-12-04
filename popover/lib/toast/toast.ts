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

const defaults: Required<ToastOptions> = {
  timeout: 3000,
  type: "info",
  closeButton: true,
};

let host: HTMLElement | null = null;

function getHost(): HTMLElement {
  if (!host || !host.isConnected) {
    host = document.createElement("div");
    host.className = "toast-host";
    host.popover = "manual";
    document.body.append(host);
  }
  if (!host.matches(":popover-open")) {
    host.showPopover();
  }
  return host;
}

function toast(message: string | Node, options: ToastOptions = {}): ToastInstance {
  const { timeout, type, closeButton } = { ...defaults, ...options };

  const element = document.createElement("div");
  element.className = `toast toast-${type}`;
  element.setAttribute("role", type === "error" ? "alert" : "status");

  const body = document.createElement("div");
  body.className = "toast-body";
  if (typeof message === "string") {
    body.innerHTML = message;
  } else {
    body.append(message);
  }
  element.append(body);

  let timer: ReturnType<typeof setTimeout> | undefined;
  let closing: Promise<void> | undefined;

  function close(): Promise<void> {
    closing ??= (async () => {
      clearTimeout(timer);
      element.classList.add("toast-closing");
      // wait for the transition defined in toast.css (none: resolves immediately)
      await Promise.allSettled(element.getAnimations().map((animation) => animation.finished));
      element.remove();
      if (host && host.childElementCount === 0 && host.matches(":popover-open")) {
        host.hidePopover();
      }
    })();
    return closing;
  }

  function start() {
    clearTimeout(timer);
    if (timeout > 0) {
      timer = setTimeout(close, timeout);
    }
  }

  if (closeButton) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "toast-close";
    button.setAttribute("aria-label", "Close");
    button.textContent = "×";
    button.addEventListener("click", close);
    element.append(button);
  }

  // the countdown waits while the mouse is over the toast
  element.addEventListener("mouseenter", () => clearTimeout(timer));
  element.addEventListener("mouseleave", () => {
    if (!closing) start();
  });

  getHost().append(element);

  start();

  return { element, close };
}

toast.defaults = defaults;

export default toast;
