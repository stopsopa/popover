// nothing to import: native popover attributes, React passes them to the DOM

// popover="auto": opening one closes the other
export default function Example() {
  return (
    <>
      <button popoverTarget="my-popover-1">Popover #1</button>
      <button popoverTarget="my-popover-2">Popover #2</button>

      <div id="my-popover-1" popover="auto">
        Popover #1
      </div>
      <div id="my-popover-2" popover="auto">
        Popover #2
      </div>
    </>
  );
}
