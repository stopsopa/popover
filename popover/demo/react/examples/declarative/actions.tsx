export default function Actions() {
  return (
    <>
      <button popoverTarget="dec-actions">toggle (default)</button>
      <button popoverTarget="dec-actions" popoverTargetAction="show">
        show
      </button>
      <button popoverTarget="dec-actions" popoverTargetAction="hide">
        hide
      </button>

      <div id="dec-actions" popover="auto">
        Popover content
      </div>
    </>
  );
}
