// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";

export default function Example() {
  return (
    <>
      Password{" "}
      <button popoverTarget="tip-help" aria-label="Help">
        ?
      </button>

      <span id="tip-help" popover="auto" data-popover className="right">
        At least 12 characters
      </span>
    </>
  );
}
