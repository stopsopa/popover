/**
 * interestfor is native in Chrome / Edge 142+. For other browsers the demo pages load the polyfill
 * https://github.com/mfreed7/interestfor - in your project: import "https://esm.sh/interestfor";
 */
export default function interestPolyfill() {
  if (!("interestForElement" in HTMLButtonElement.prototype)) {
    const url = "https://esm.sh/interestfor";
    import(/* @vite-ignore */ url);
  }
}
