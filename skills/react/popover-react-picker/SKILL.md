---
name: popover-react-picker
description: Picker, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Picker (React)

A widget opened next to a field to choose a value. A button opens it, it is aligned to the field, choosing a value fills the field and closes it.

Also called: date picker, color picker, emoji picker, popover picker.

Live, with code: [named anchor to the field](https://stopsopa.github.io/popover/demo/react/anchor.html?t=3), [popovertarget](https://stopsopa.github.io/popover/demo/react/declarative.html?t=5).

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
import { useId, useRef } from "react";

const colors = { red: "#d93025", blue: "#1a73e8", green: "#1e8e3e", orange: "#e37400" };

export default function ColorField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const id = useId(); // ids are global: unique per instance of the component
  const picker = useRef<HTMLDivElement>(null);

  return (
    <span className="color-field">
      <input className="color" readOnly value={value} />
      <button type="button" popoverTarget={id} aria-label="Choose a color">
        🎨
      </button>

      <div ref={picker} id={id} popover="auto" data-popover className="color-picker bottom-left">
        {Object.entries(colors).map(([name, color]) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            style={{ background: color }}
            // choosing a value fills the field and closes the picker
            onClick={() => {
              onChange(color);
              picker.current!.hidePopover();
            }}
          />
        ))}
      </div>
    </span>
  );
}
```

```css
/* one field = one scope: the same anchor name can repeat on the page */
.color-field {
  anchor-scope: --color;
}
/* the anchor is the field, not the button which opens the picker */
.color {
  anchor-name: --color;
}
.color-picker {
  position-anchor: --color;
  padding: 8px;
  border: 1px solid #dadce0;
  border-radius: 8px;
}
/* layout only while open: never display on a closed popover */
.color-picker:popover-open {
  display: grid;
  grid-template-columns: repeat(4, 28px);
  gap: 6px;
}
.color-picker button {
  height: 28px;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
}
```

React keeps the value, the browser keeps open / closed: the button toggles the picker, a click outside and
Esc close it. No portal: it is in the top layer, not cut by `overflow` of the parents.

## Details

- JSX: `popover="auto"` (write the value), `popoverTarget`, `popoverTargetAction`, lowercase `interestfor`,
  `className`. Events: `onBeforeToggle`, `onToggle`. Methods through a ref: `ref.current.showPopover()`.
- Without the anchor rules the picker is placed next to the button which opened it. `anchor-name` on the field
  + `position-anchor` on the picker move it to the field, the classes of popover.css still work.
  `anchor-scope` on the wrapper keeps the name inside of one instance of the component.
- Open it also when the field gets focus: `onFocus={() => picker.current!.showPopover()}`.
- The content is yours: a calendar grid, emoji, swatches. Heavy content only while open: keep the popover
  element rendered, and render its children from `onToggle={(e) => setOpen(e.newState === "open")}`.
- A native control is enough (`<input type="date">`, `<input type="color">`): use it, no popover needed.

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
