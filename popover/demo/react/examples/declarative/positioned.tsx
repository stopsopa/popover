import "../../../../skills/popover-api/popover.css";

export default function Positioned() {
  return (
    <>
      <button popoverTarget="dec-pos">Toggle the popover</button>

      <div id="dec-pos" popover="auto" data-popover className="right">
        Popover content
        <button popoverTarget="dec-pos" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
