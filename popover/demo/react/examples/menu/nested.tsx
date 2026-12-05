import "../../../../skills/popover-api/popover.css";

export default function Nested() {
  return (
    <>
      <style>{`
        #men-main,
        #men-sub {
          --popover-offset: 0px;
          padding: 4px;
        }
        #men-main > *,
        #men-sub > * {
          display: block;
          padding: 4px 12px;
        }
      `}</style>

      <button popoverTarget="men-main">Menu</button>

      <div
        id="men-main"
        popover="auto"
        data-popover
        className="bottom-left"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) {
            e.currentTarget.hidePopover(); // the submenu is its child: it goes too
          }
        }}
      >
        <a href="#men-home">Home</a>
        <button popoverTarget="men-sub" popoverTargetAction="show" interestfor="men-sub">
          Pizza &gt;
        </button>
        <div id="men-sub" popover="auto" data-popover className="right-top">
          <a href="#men-margherita">Margherita</a>
          <a href="#men-pepperoni">Pepperoni</a>
          <a href="#men-vegan">Vegan</a>
        </div>
        <a href="#men-music">Music</a>
      </div>
    </>
  );
}
