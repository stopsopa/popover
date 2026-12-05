import type { MouseEvent } from "react";

import "../../../../skills/popover-api/popover.css";
import "../../../../skills/popover-api/popover.ts"; // popovertarget on <li>
import "../../../menu.css";
import Draggable from "../../Draggable.tsx"; // draggable box of the demo pages only, not a part of the solution

type Item = { label: string; items?: Item[] };

const items: Item[] = [
  { label: "one" },
  { label: "submenu 1", items: [{ label: "one" }, { label: "two" }] },
  { label: "two" },
  {
    label: "submenu 2",
    items: [
      { label: "one" },
      {
        label: "submenu 3, a longer one",
        items: [
          { label: "one" },
          { label: "submenu 4", items: [{ label: "one" }, { label: "two" }] },
          { label: "two" },
        ],
      },
      { label: "submenu 5", items: [{ label: "one" }, { label: "two" }] },
    ],
  },
];

type ListProps = {
  id: string;
  items: Item[];
  className: string;
  onClick?: (e: MouseEvent<HTMLUListElement>) => void;
};

/** one level of the menu: a popover. A row with items renders the next level inside of itself */
function List({ id, items, className, onClick }: ListProps) {
  return (
    <ul
      id={id}
      className={`menu ${className}`}
      popover="auto"
      data-popover
      onClick={onClick}
    >
      {items.map((item, i) =>
        item.items ? (
          <li key={i} popoverTarget={`${id}-${i}`} tabIndex={0}>
            {item.label}
            <List id={`${id}-${i}`} items={item.items} className="right-top" />
          </li>
        ) : (
          <li key={i}>
            <a href={`#${id}-${i}`}>{item.label}</a>
          </li>
        ),
      )}
    </ul>
  );
}

export default function Menu() {
  return (
    // the menu stays the next sibling of the burger: .burger:has(+ :popover-open) turns it into ×
    <Draggable name="burger" style={{ left: 30, top: 30 }}>
      <span data-drag-handle></span>
      <button className="burger" popoverTarget="men-menu" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <List
        id="men-menu"
        items={items}
        className="bottom-left"
        // a click on a link closes the whole tree
        onClick={(e) => {
          if ((e.target as Element).closest("a")) {
            e.currentTarget.hidePopover();
          }
        }}
      />
      <span data-drag-handle></span>
    </Draggable>
  );
}
