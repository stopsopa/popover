// nothing to import: what popover.css does, written by hand

export default function Example() {
  return (
    <>
      <style>{`
        #my-popover {
          position-anchor: auto; /* the implicit anchor: the button which opened it */
          inset: auto;
          margin: 0;
          top: calc(anchor(bottom) + 6px);
          left: anchor(left);
          position-try-fallbacks: flip-block, flip-inline;
        }
      `}</style>

      <button popoverTarget="my-popover">Toggle the popover</button>

      <div id="my-popover" popover="auto">
        under the button
      </div>
    </>
  );
}
