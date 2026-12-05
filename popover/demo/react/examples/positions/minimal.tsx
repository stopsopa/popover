import "../../../../skills/popover-api/popover.css";

export default function Minimal() {
  return (
    <>
      <button popoverTarget="pos-min">anchor</button>

      <div id="pos-min" popover="auto" data-popover className="right-top">
        className="right-top"
      </div>
    </>
  );
}
