export default function Auto() {
  return (
    <>
      <button popoverTarget="dec-auto-1" popoverTargetAction="show">
        Show popover #1
      </button>
      <button popoverTarget="dec-auto-2" popoverTargetAction="show">
        Show popover #2
      </button>

      <div id="dec-auto-1" popover="auto">
        Popover content #1
      </div>
      <div id="dec-auto-2" popover="auto">
        Popover content #2
      </div>
    </>
  );
}
