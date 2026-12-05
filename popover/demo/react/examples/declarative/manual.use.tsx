// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";

// manual: no light dismiss, no Esc, several can be open at once
export default function Example() {
  return (
    <>
      <button popoverTarget="my-popover">Toggle</button>

      <div
        id="my-popover"
        popover="manual"
        data-popover
        className="bottom-left"
      >
        Stays open until closed
        <button popoverTarget="my-popover" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
