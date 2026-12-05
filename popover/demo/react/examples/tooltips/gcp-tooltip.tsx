import "../../../../skills/popover/popover.css";
import "../../../../gcp-css.css"; // class gcp-tooltip: the dark look of a tooltip (https://github.com/stopsopa/gcp-css)
import "interestfor"; // <button> and <a>: polyfill (npm install interestfor@latest), where interestfor is native it does nothing
import "../../../../skills/popover/popover.ts"; // <span>: interestfor is ignored on it, popover.js gives the same with popoverTarget + data-popover-hover

export default function GcpTooltip() {
  return (
    <>
      <button interestfor="tip-gcp-button">a button</button>{" "}
      <a
        href="https://github.com/stopsopa/gcp-css"
        target="_blank"
        interestfor="tip-gcp-link"
      >
        a link
      </a>{" "}
      {/* tabIndex={0}: reachable with Tab, as the button and the link are */}
      <span
        className="target"
        popoverTarget="tip-gcp-span"
        data-popover-hover
        tabIndex={0}
        aria-describedby="tip-gcp-span"
      >
        a span
      </span>
      <span
        id="tip-gcp-button"
        popover="hint"
        data-popover
        className="bottom gcp-tooltip"
      >
        Tooltip of a button
      </span>
      <span
        id="tip-gcp-link"
        popover="hint"
        data-popover
        className="bottom gcp-tooltip"
      >
        Tooltip of a link
      </span>
      <span
        id="tip-gcp-span"
        popover="hint"
        data-popover
        className="bottom gcp-tooltip"
      >
        Tooltip of a span
      </span>
    </>
  );
}
