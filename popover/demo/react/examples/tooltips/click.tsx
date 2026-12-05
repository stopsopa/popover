import "../../../../skills/popover/popover.css";
import "../../../../gcp-css.css"; // class gcp-tooltip: the dark look of a tooltip (https://github.com/stopsopa/gcp-css)

export default function Click() {
  return (
    <>
      Password{" "}
      <button popoverTarget="tip-click" aria-label="Help">
        ?
      </button>
      <span
        id="tip-click"
        popover="auto"
        data-popover
        className="right gcp-tooltip"
      >
        At least 12 characters
      </span>
    </>
  );
}
