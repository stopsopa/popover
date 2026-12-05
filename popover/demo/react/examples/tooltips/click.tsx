import "../../../../skills/popover-api/popover.css";

export default function Click() {
  return (
    <>
      Password{" "}
      <button popoverTarget="tip-click" aria-label="Help">
        ?
      </button>
      <span id="tip-click" popover="auto" data-popover className="right">
        At least 12 characters
      </span>
    </>
  );
}
