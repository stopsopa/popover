// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React

// interestfor: native in Chrome / Edge 142+, the polyfill for the other browsers (once, in main.tsx)
if (!("interestForElement" in HTMLButtonElement.prototype)) {
  import(/* @vite-ignore */ "https://esm.sh/interestfor");
}

export default function Example() {
  return (
    <>
      <a href="https://developer.mozilla.org/en-US/docs/Web/API/Popover_API" interestfor="my-preview">
        Popover API
      </a>

      <div id="my-preview" popover="hint" data-popover className="bottom-left">
        <strong>developer.mozilla.org</strong>
        <br />a preview, the click still follows the link
      </div>
    </>
  );
}
