---
name: popover-react-combobox-list
description: Combobox list, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Combobox list (React)

A list of options under a text field, filtered while typing. It is opened by typing, not by a button, and sticks to the field.

Also called: autocomplete, typeahead, suggestions, custom select, listbox.

Live, with code: [anchored by name](https://stopsopa.github.io/popover/demo/react/anchor.html?t=3), [showPopover()](https://stopsopa.github.io/popover/demo/react/methods.html?t=1), [loaded when it opens](https://stopsopa.github.io/popover/demo/react/methods.html?t=5).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Import once, in the entry file |

## Setup

```tsx
// entry file (main.tsx), once
import "./popover.css";
```

```tsx
import { useRef, useState } from "react";

export default function City({ search }: { search: (text: string) => Promise<string[]> }) {
  const list = useRef<HTMLUListElement>(null);
  const [value, setValue] = useState("");
  const [items, setItems] = useState<string[]>([]);

  return (
    <>
      <input
        className="city"
        autoComplete="off"
        value={value}
        onChange={async (e) => {
          setValue(e.target.value);
          const found = await search(e.target.value);
          setItems(found);
          // true: show, false: hide. Safe when it is already in that state
          list.current!.togglePopover(found.length > 0);
        }}
      />

      <ul ref={list} className="city-list bottom-left" popover="auto" data-popover>
        {items.map((text) => (
          <li
            key={text}
            onClick={() => {
              setValue(text);
              list.current!.hidePopover();
            }}
          >
            {text}
          </li>
        ))}
      </ul>
    </>
  );
}
```

```css
/* one combobox = one scope: the same anchor name can repeat on the page */
.city-field {
  anchor-scope: --city;
}
/* no invoker button: the field is the anchor, by name */
.city {
  anchor-name: --city;
}
.city-list {
  position-anchor: --city;
  min-width: anchor-size(width); /* at least as wide as the field */
  max-height: 240px;
  overflow: auto;
  list-style: none;
  margin: 0;
  padding: 4px;
  --popover-offset: 2px;
}
.city-list li {
  padding: 6px 12px;
  cursor: pointer;
}
.city-list li:hover {
  background: #f1f3f4;
}
```

React keeps the value and the items, the browser keeps open / closed.

## Details

- `anchor-name` on the field + `position-anchor` on the list: the classes of popover.css work against the
  field. `bottom-left` = under it, left edges aligned; no room below: it flips above by itself.
- The component used more than once on a page: wrap the input and the list in `<div className="city-field">`
  (`anchor-scope`), otherwise every list sticks to the last field with that name.
- `popover="auto"`: a click outside and Esc close the list, natively. Opening it does not move focus: the user
  keeps typing. No portal: it is in the top layer, not cut by `overflow` of the parents.
- Keep the list rendered, do not mount it only when there are items: `togglePopover()` needs the element.
- Not from the Popover API, yours to write: arrow keys / Enter over the options and the aria roles
  (`role="combobox"` + `aria-expanded` + `aria-controls` on the input, `role="listbox"` / `role="option"`).

**Where it appears**: a `className` on the `data-popover` element, none = `top`.

| Group | Classes |
| --- | --- |
| centered on a side | `top` `bottom` `left` `right` |
| side + aligned edge | `top-left` `top-right` `bottom-left` `bottom-right` `left-top` `left-bottom` `right-top` `right-bottom` |
| diagonal, corner only | `topleft` `topright` `bottomleft` `bottomright` |
| over the anchor | `center`, `cover-top` `cover-bottom` `cover-left` `cover-right`, `cover-top-left` `cover-top-right` `cover-bottom-left` `cover-bottom-right` |

`bottom-left` = below, left edges aligned. `right-top` = on the right, top edges aligned.
Distance: `--popover-offset` (default `10px`) on the popover or any parent. No room on that side: it flips to
the opposite one by itself. Without `data-popover` the popover is a plain native one, centered in the window.

## Rules

- No positioning library, no `z-index` (an open popover is in the top layer, above everything), no coordinates.
- Every popover has a unique `id`. Several invokers may point to one popover.
- **Never set `display` on a closed popover**: `#p { display: flex }` or `.menu > * { display: block }` (it also
  matches a nested popover) overrides the `display: none` of the closed state and it is always visible. Put it
  under `:popover-open`, or exclude popovers: `.menu > :not([popover])`.

## This skill is one of a family

Split from one big skill, `popover` (https://github.com/stopsopa/popover, demos: https://stopsopa.github.io/popover/guide.html),
into `popover-<vanilla|react>-<component>`: tooltip, toggletip, popover, hover-card, dropdown-menu, nested-menu, hamburger-menu, context-menu, toast, modal-dialog, non-modal-dialog, popconfirm, combobox-list, picker, coach-mark, floating-toolbar, badge-anchored-label.

- This skill is complete for its component: do not read the other ones unless you are pointed to them.
- Given several of them: a file with the same name is the same file in each. Copy and load it once.
- `popover.css` is a universal file, downloaded from that repository (`popover/skills/popover/popover.css`).
  Skills outside of this family carry it too: it is the same file there, one copy in the project is enough. 
  So if it will be mentioned in other skills then strongly reuse it. First download wins all.
- A file of the skill needs a change (a bug, a missing option): patching the copy in the project is fine, but
  tell the user at once what, why, and that it belongs upstream: `popover/skills/popover/` of that repository
  (the `.ts`, never the generated `.js` / `.d.ts`).
