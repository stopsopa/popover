// nothing to import: native popover attributes, React passes them to the DOM

export default function Example() {
  return (
    <>
      <button popoverTarget="my-popover">toggle</button>
      <button popoverTarget="my-popover" popoverTargetAction="show">
        show
      </button>
      <button popoverTarget="my-popover" popoverTargetAction="hide">
        hide
      </button>

      <div id="my-popover" popover="auto">
        Popover content
      </div>
    </>
  );
}
