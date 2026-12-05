import "../../../../skills/popover-api/popover.css";

export default function PopoverOpen() {
  return (
    <>
      <style>{`
        /* only while open: "display: flex" on #sty-open itself would show it always */
        #sty-open:popover-open {
          display: flex;
          gap: 20px;
        }
        /* the state seen from outside: the button right before the open popover */
        button:has(+ #sty-open:popover-open) {
          background: gold;
        }
      `}</style>

      <button popoverTarget="sty-open">Toggle the popover</button>
      <div id="sty-open" popover="auto" data-popover className="right">
        <span>one</span>
        <span>two</span>
        <span>three</span>
      </div>
    </>
  );
}
