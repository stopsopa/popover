export default function Implicit() {
  return (
    <>
      <style>{`
        #anc-implicit {
          position-anchor: auto; /* the implicit anchor: the button which opened me */
          inset: auto; /* [popover] has inset: 0 ... */
          margin: 0; /* ... and margin: auto, which center it */
          top: calc(anchor(bottom) + 6px);
          left: anchor(left);
          position-try-fallbacks: flip-block, flip-inline;
        }
      `}</style>

      <button popoverTarget="anc-implicit">Toggle the popover</button>

      <div id="anc-implicit" popover="auto">
        under the button, left edges aligned
      </div>
    </>
  );
}
