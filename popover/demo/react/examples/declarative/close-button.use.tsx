// nothing to import: native popover attributes, React passes them to the DOM

export default function Example() {
  return (
    <>
      <button popoverTarget="my-popover">Toggle the popover</button>

      <div id="my-popover" popover="auto">
        Popover content
        <button popoverTarget="my-popover" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
