// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// the CSS of the animation goes to your stylesheet (here inline to keep it in one file)

export default function Example() {
  return (
    <>
      <style>{`
        /* closed, and where the exit ends */
        #my-popover {
          opacity: 0;
          scale: 0.8;
          transition:
            opacity 0.3s,
            scale 0.3s,
            display 0.3s allow-discrete,
            overlay 0.3s allow-discrete;
        }
        /* open */
        #my-popover:popover-open {
          opacity: 1;
          scale: 1;
        }
        /* where the entry starts from */
        @starting-style {
          #my-popover:popover-open {
            opacity: 0;
            scale: 0.8;
          }
        }
      `}</style>

      <button popoverTarget="my-popover">Toggle the popover</button>

      <div id="my-popover" popover="auto" data-popover className="right">
        fades in and out
      </div>
    </>
  );
}
