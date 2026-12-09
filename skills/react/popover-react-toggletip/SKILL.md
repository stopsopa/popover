---
name: popover-react-toggletip
description: Toggletip, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Toggletip (React)

A tooltip opened by a press of a small button, typically help text next to a form field. Works on touch screens, where hover does not exist.

Also called: info button, help bubble, click tooltip, "?" icon.

Live, with code: [tooltip on press](https://stopsopa.github.io/popover/demo/react/tooltips.html?t=2).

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
import { useId } from "react";

export default function PasswordField() {
  const tip = useId(); // ids are global: unique per instance of the component

  return (
    <>
      <label htmlFor="password">Password</label>
      <input id="password" type="password" />
      <button type="button" popoverTarget={tip} aria-label="Help">
        ?
      </button>

      <span id={tip} popover="auto" data-popover className="right toggletip">
        At least 12 characters
      </span>
    </>
  );
}
```

```css
.toggletip {
  border: 0;
  border-radius: 4px;
  padding: 6px 10px;
  background: #3c4043;
  color: #fff;
  font-size: 13px;
}
```

No state, no handlers. The browser does it: the button toggles it, a click outside and Esc close it, and
opening another one closes this one.

## Details

- The invoker is a `<button>` (`type="button"` inside of a form, otherwise it submits) with `aria-label`.
- JSX: `popover="auto"` (write the value), `popoverTarget`, `popoverTargetAction`, lowercase `interestfor`,
  `className`. Events: `onBeforeToggle`, `onToggle`. Methods through a ref: `ref.current.showPopover()`.
- Content can be interactive (a link to the docs). A button which closes it from inside:
  `<button popoverTarget={tip} popoverTargetAction="hide">Close</button>`.
- It should not close a menu or panel which is open: `popover="hint"` in place of `popover="auto"`.
- A popover has no look of its own (white box, black border): give it your own class. With gcp-css (https://github.com/stopsopa/gcp-css): `className="right gcp-tooltip"`.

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
