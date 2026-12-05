import "./popover-api/popover.css";
import "./popover-api/popover.js"; // popovertarget + data-popover-hover on <li>, nothing to call
import "interestfor"; // npm install interestfor - polyfill, where interestfor is native it does nothing
// types of interestfor / popoverTarget on any element: copy ./popover-api/popover-react.d.ts to the project

export default function Menubar() {
  return (
    <nav
      style={{ display: "flex", gap: 4 }}
      // a click on a link closes the whole branch
      onClick={(e) => {
        const target = e.target as Element;
        if (target.closest("[popover] a")) target.closest<HTMLElement>("nav > [popover]")!.hidePopover();
      }}
    >
      {/* down: press or hover / focus. action "show": a press after hover doesn't close it */}
      <button popoverTarget="products" popoverTargetAction="show" interestfor="products">
        Products
      </button>
      <ul id="products" className="menu bottom-left" popover="auto" data-popover>
        <li>
          <a href="/compute">Compute</a>
        </li>
        {/* sideways: the next level inside of the row, press or hover, any depth */}
        <li popoverTarget="storage" data-popover-hover tabIndex={0}>
          Storage ›
          <ul id="storage" className="menu right-top" popover="auto" data-popover>
            <li>
              <a href="/buckets">Buckets</a>
            </li>
            <li>
              <a href="/disks">Disks</a>
            </li>
          </ul>
        </li>
      </ul>
      <a href="/pricing">Pricing</a>
    </nav>
  );
}
