export default function CloseButton() {
  return (
    <>
      <button popoverTarget="dec-close">Toggle the popover</button>

      <div id="dec-close" popover="auto">
        Popover content
        <button popoverTarget="dec-close" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
