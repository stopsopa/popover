import "../../../../skills/popover-api/popover.css";

export default function Animation() {
  return (
    <>
      <style>{`
        /* closed (also: where the exit ends) */
        #sty-anim {
          opacity: 0;
          scale: 0.8;
          transition:
            opacity 0.3s,
            scale 0.3s,
            display 0.3s allow-discrete,
            overlay 0.3s allow-discrete;
        }
        /* open */
        #sty-anim:popover-open {
          opacity: 1;
          scale: 1;
        }
        /* where the entry starts from */
        @starting-style {
          #sty-anim:popover-open {
            opacity: 0;
            scale: 0.8;
          }
        }
      `}</style>

      <button popoverTarget="sty-anim">Toggle the popover</button>

      <div id="sty-anim" popover="auto" data-popover className="right">
        fades in and out
      </div>
    </>
  );
}
