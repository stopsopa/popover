// GENERATED from toast.ts by popover/scripts/transpile.ts - do not edit, edit the .ts file
const defaults = {
    timeout: 3000,
    type: "info",
    closeButton: true,
};
let host = null;
function getHost() {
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
function toast(message, options = {}) {
    const { timeout, type, closeButton } = { ...defaults, ...options };
    const element = document.createElement("div");
    element.className = `toast toast-${type}`;
    element.setAttribute("role", type === "error" ? "alert" : "status");
    const body = document.createElement("div");
    body.className = "toast-body";
    if (typeof message === "string") {
        body.innerHTML = message;
    }
    else {
        body.append(message);
    }
    element.append(body);
    let timer;
    let closing;
    function close() {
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
        if (!closing)
            start();
    });
    getHost().append(element);
    start();
    return { element, close };
}
toast.defaults = defaults;
export default toast;
