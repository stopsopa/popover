// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";

export default function Example() {
  return (
    <>
      <style>{`
        /* display only while open: on #my-popover itself it would show it always */
        #my-popover:popover-open {
          display: flex;
          gap: 20px;
        }
        /* the button right before the open popover */
        button:has(+ #my-popover:popover-open) {
          background: gold;
        }
      `}</style>

      <button popoverTarget="my-popover">Toggle the popover</button>
      <div id="my-popover" popover="auto" data-popover className="right">
        <span>one</span>
        <span>two</span>
      </div>
    </>
  );
}
