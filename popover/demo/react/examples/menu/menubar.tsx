import type { MouseEvent } from "react";

import "../../../../skills/popover-api/popover.css";
import "../../../../skills/popover-api/popover.ts"; // popovertarget + data-popover-hover on <li>
import "interestfor"; // polyfill: always load it, where interestfor is native it does nothing
import "../../../menu.css";
import { useKnobs } from "../../knobs.tsx";

type Item = { label: string; items?: Item[] };
type Top = { label: string; items?: Item[]; align: "left" | "right" };

const menu: Top[] = [
  {
    label: "Products",
    align: "left",
    items: [
      { label: "Compute" },
      {
        label: "Storage",
        items: [
          { label: "Buckets" },
          { label: "Disks", items: [{ label: "SSD" }, { label: "HDD" }] },
        ],
      },
      { label: "Networking" },
    ],
  },
  {
    label: "Solutions",
    align: "left",
    items: [
      {
        label: "By industry",
        items: [{ label: "Retail" }, { label: "Healthcare" }],
      },
      { label: "Startups" },
    ],
  },
  { label: "Pricing", align: "left" },
  // the last one opens to the left (every level also flips by itself when there is no room)
  {
    label: "Docs",
    align: "right",
    items: [
      { label: "Quickstart" },
      { label: "API reference", items: [{ label: "REST" }, { label: "gRPC" }] },
    ],
  },
];

const slug = (label: string) => label.toLowerCase().replace(/\W+/g, "-");

/** sideways: a row with a submenu inside of it, press or hover (popover.js) */
function List({
  id,
  items,
  className,
  side,
}: {
  id: string;
  items: Item[];
  className: string;
  side: string;
}) {
  return (
    <ul id={id} className={`menu ${className}`} popover="auto" data-popover>
      {items.map((item) =>
        item.items ? (
          <li
            key={item.label}
            popoverTarget={`men-${slug(item.label)}`}
            data-popover-hover
            tabIndex={0}
          >
            {item.label}
            <List
              id={`men-${slug(item.label)}`}
              items={item.items}
              className={side}
              side={side}
            />
          </li>
        ) : (
          <li key={item.label}>
            <a href={`#men-${slug(item.label)}`}>{item.label}</a>
          </li>
        ),
      )}
    </ul>
  );
}

export default function Menubar() {
  const knob = useKnobs();
  // a click on a link closes the whole branch: the top level dropdown it is in
  const onClick = (e: MouseEvent<HTMLElement>) => {
    const target = e.target as Element;
    if (target.closest("[popover] a")) {
      target.closest<HTMLElement>("nav > [popover]")!.hidePopover();
    }
  };

  return (
    <header className="mbar-page">
      <nav className="mbar" onClick={onClick}>
        <a className="mbar-logo" href="#men-home">
          Acme
        </a>
        {menu.map(({ label, items, align }) => {
          const id = `men-${slug(label)}`;
          if (!items) {
            return (
              <a key={label} href={`#${id}`}>
                {label}
              </a>
            );
          }
          return [
            // down: press (action "show" so a press after hover doesn't close it) or hover / focus (interestfor)
            <button
              key={label}
              popoverTarget={id}
              popoverTargetAction="show"
              interestfor={id}
            >
              {label}
            </button>,
            <List
              key={id}
              id={id}
              items={items}
              className={align === "left" ? "bottom-left" : "bottom-right"}
              // right-top / left-top: the side of the submenus and of the arrows of their rows (demo/menu.css)
              side={align === "left" ? `${knob("side")}-top` : "left-top"}
            />,
          ];
        })}
      </nav>

      <section className="mbar-hero">
        <h1>Build faster</h1>
        <p>
          The hero section of the page: the dropdowns cover it, nothing moves.
        </p>
      </section>
    </header>
  );
}
