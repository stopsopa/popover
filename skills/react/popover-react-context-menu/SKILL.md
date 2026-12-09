---
name: popover-react-context-menu
description: Context menu, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Context menu (React)

A menu of actions for the element under the mouse, opened with the right button (or a long press).

Also called: right-click menu, popup menu.

Live, with code: [showPopover({ source })](https://stopsopa.github.io/popover/demo/react/methods.html?t=2), [menu inside](https://stopsopa.github.io/popover/demo/react/menu.html?t=1).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Import once, in the entry file |

## Setup

One menu for all rows, opened from `onContextMenu`.

```tsx
// entry file (main.tsx), once
import "./popover.css";
```

```tsx
import { useRef, useState } from "react";

type File = { id: string; name: string };

export default function Files({ files, run }: { files: File[]; run: (action: string, file: File) => void }) {
  const menu = useRef<HTMLUListElement>(null);
  const [file, setFile] = useState<File | null>(null);

  const act = (action: string) => {
    if (file) run(action, file);
    menu.current!.hidePopover();
  };

  return (
    <>
      <ul>
        {files.map((item) => (
          <li
            key={item.id}
            onContextMenu={(e) => {
              e.preventDefault(); // no menu of the browser
              setFile(item);
              menu.current!.hidePopover(); // open for another row: move it
              // source: the element popover.css places the menu against
              menu.current!.showPopover({ source: e.currentTarget });
            }}
          >
            {item.name}
          </li>
        ))}
      </ul>

      <ul ref={menu} className="menu bottom-left" popover="auto" data-popover>
        <li>
          <button type="button" onClick={() => act("rename")}>
            Rename
          </button>
        </li>
        <li>
          <button type="button" onClick={() => act("delete")}>
            Delete
          </button>
        </li>
      </ul>
    </>
  );
}
```

```css
.menu {
  list-style: none;
  margin: 0;
  padding: 4px;
  min-width: 150px;
  --popover-offset: 2px;
}
.menu button {
  display: block;
  width: 100%;
  padding: 6px 12px;
  border: 0;
  background: none;
  text-align: start;
  cursor: pointer;
}
```

The open / closed state is the browser's: a click outside and Esc close it (`popover="auto"`), it is above
everything (no portal). React keeps only which row it is for.

## Details

- JSX: `popover="auto"` (write the value), `popoverTarget`, `popoverTargetAction`, lowercase `interestfor`,
  `className`. Events: `onBeforeToggle`, `onToggle`. Methods through a ref: `ref.current.showPopover()`.
- `showPopover({ source })`: `source` is the anchor. The class decides where around it: `bottom-left` under the
  row, `right-top` beside it, `cover-top-left` over its corner. No room: it flips by itself.
- Exactly at the pointer instead of next to the element. The only case where coordinates are right: no
  `data-popover`, and before `showPopover()` (without `source`):

  ```tsx
  Object.assign(menu.current!.style, { inset: "auto", margin: "0", left: `${e.clientX}px`, top: `${e.clientY}px` });
  ```

  A popover is `position: fixed`, so these are window coordinates. Nothing flips it at the edges then.
- Keyboard users have no right click: give each row a visible ⋯ button which opens the same menu
  (`menu.current!.showPopover({ source: e.currentTarget })`).
- Submenus inside: an `auto` popover nested in the menu is its child, see the nested menu.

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
