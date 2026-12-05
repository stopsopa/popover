// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React
// interestfor polyfill (https://github.com/mfreed7/interestfor), once per application (main.tsx).
// Always import it: where interestfor is native (Chrome / Edge 142+) it does nothing.
// npm install interestfor@latest  (the same command updates it to the newest version)
import "interestfor";

export default function Example() {
  return (
    <>
      <button popoverTarget="my-menu">Menu</button>

      {/* a click on a link closes the whole tree: the submenu goes with its parent */}
      <div
        id="my-menu"
        popover="auto"
        data-popover
        className="bottom-left"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) e.currentTarget.hidePopover();
        }}
      >
        <a href="/home">Home</a>
        {/* opens on press and on hover / focus */}
        <button
          popoverTarget="my-sub"
          popoverTargetAction="show"
          interestfor="my-sub"
        >
          Pizza &gt;
        </button>
        {/* inside of the parent popover: its child, opening it does not close the parent */}
        <div id="my-sub" popover="auto" data-popover className="right-top">
          <a href="/margherita">Margherita</a>
          <a href="/pepperoni">Pepperoni</a>
        </div>
      </div>
    </>
  );
}
