// once per application (main.tsx): popover.css from the popover skill, copied to ./popover/
import "./popover/popover.css";
// optional, class gcp-tooltip: the dark look of a tooltip. gcp-css.css from https://github.com/stopsopa/gcp-css
import "./gcp-css.css";

export default function Example() {
  return (
    <>
      Password{" "}
      <button popoverTarget="tip-help" aria-label="Help">
        ?
      </button>
      <span
        id="tip-help"
        popover="auto"
        data-popover
        className="right gcp-tooltip"
      >
        At least 12 characters
      </span>
    </>
  );
}
