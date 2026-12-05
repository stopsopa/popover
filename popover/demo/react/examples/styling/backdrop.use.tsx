// nothing to import: native popover attributes, React passes them to the DOM

export default function Example() {
  return (
    <>
      <style>{`
        #my-popover::backdrop {
          background: rgb(0 0 0 / 0.4);
          backdrop-filter: blur(3px);
        }
      `}</style>

      <button popoverTarget="my-popover">Toggle the popover</button>

      <div id="my-popover" popover="auto">
        The page behind is dimmed
      </div>
    </>
  );
}
