import type { MouseEvent } from "react";

// once per application (main.tsx): popover.css from the popover-api skill, copied to ./popover-api/
import "./popover-api/popover.css";
// once per application: popoverTarget on any element and data-popover-hover, nothing to call
import "./popover-api/popover.js";
// TypeScript: copy popover-react.d.ts from the skill too, it adds interestfor and popoverTarget (any element) to the types of React

type Item = { label: string; href?: string; items?: Item[] };

const items: Item[] = [
  { label: "one", href: "/one" },
  {
    label: "submenu",
    items: [
      { label: "one", href: "/sub-one" },
      { label: "two", href: "/sub-two" },
    ],
  },
];

/** one level: an auto popover inside of the row which opens it. Near the right edge it flips */
function List({
  id,
  items,
  className,
  onClick,
}: {
  id: string;
  items: Item[];
  className: string;
  onClick?: (e: MouseEvent<HTMLUListElement>) => void;
}) {
  return (
    <ul
      id={id}
      className={className}
      popover="auto"
      data-popover
      onClick={onClick}
      style={{ listStyle: "none", padding: 4 }}
    >
      {items.map((item, i) =>
        item.items ? (
          <li key={i} popoverTarget={`${id}-${i}`} tabIndex={0}>
            {item.label}
            <List id={`${id}-${i}`} items={item.items} className="right-top" />
          </li>
        ) : (
          <li key={i}>
            <a href={item.href}>{item.label}</a>
          </li>
        ),
      )}
    </ul>
  );
}

export default function Example() {
  return (
    <>
      <button popoverTarget="my-menu">Menu</button>
      <List
        id="my-menu"
        items={items}
        className="bottom-left"
        // a click on a link closes the whole tree
        onClick={(e) => {
          if ((e.target as Element).closest("a")) e.currentTarget.hidePopover();
        }}
      />
    </>
  );
}
