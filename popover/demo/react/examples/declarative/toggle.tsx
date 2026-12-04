export default function Toggle() {
  return (
    <>
      <button popoverTarget="dec-toggle">Toggle the popover</button>

      <div id="dec-toggle" popover="auto">
        Popover content <input type="text" />
      </div>
    </>
  );
}
