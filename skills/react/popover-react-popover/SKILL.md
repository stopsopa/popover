---
name: popover-react-popover
description: Popover, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Popover (React)

Non-modal floating panel next to the element which opened it, with any content.

Also called: popup, flyout, callout, popup panel, bubble.

Live, with code: [positioned](https://stopsopa.github.io/popover/demo/react/declarative.html?t=5), [close button](https://stopsopa.github.io/popover/demo/react/declarative.html?t=3), [auto](https://stopsopa.github.io/popover/demo/react/declarative.html?t=4), [methods](https://stopsopa.github.io/popover/demo/react/methods.html?t=1), [animation](https://stopsopa.github.io/popover/demo/react/styling.html?t=3).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Import once, in the entry file |
| [popover.js](popover.js) (+ [popover.ts](popover.ts), [popover.d.ts](popover.d.ts)) | makes `popoverTarget` and `data-popover-hover` work on any element, not only `<button>`. Import once, in the entry file, nothing to call |
| [popover-react.d.ts](popover-react.d.ts) | TypeScript: types of `interestfor` and of `popoverTarget` on any element. Copy it anywhere `tsconfig.json` includes, nothing to import |

`.js` and `.d.ts` are generated from the `.ts` (ES modules). No build step: use the `.js`. TypeScript + bundler: the `.ts` can be used in its place.

## Setup

```tsx
// entry file (main.tsx), once
import "./popover.css";
```

```tsx
export default function Info() {
  return (
    <>
      <button popoverTarget="info">Toggle</button>

      <div id="info" popover="auto" data-popover className="bottom-left">
        Content
        <button popoverTarget="info" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </>
  );
}
```

No state, no handlers. The browser does it: click outside and Esc close it, it is above everything (top layer,
no portal needed).

- JSX: `popover="auto"` (write the value), `popoverTarget`, `popoverTargetAction`, lowercase `interestfor`,
  `className`. Events: `onBeforeToggle`, `onToggle`. Methods through a ref: `ref.current.showPopover()`.
- `popoverTarget` works on `<button>` and `<input>`. `popoverTargetAction`: `toggle` (default), `show`, `hide`.
- `data-popover` turns on popover.css: the popover is placed next to the element which opened it.
- Ids are global: in a component rendered many times build them with `useId()`.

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

## How it closes

| `popover=` | Closes on click outside / Esc | Opening it closes other popovers | Use for |
| --- | --- | --- | --- |
| `auto` (default) | yes | other `auto` ones, except those it is nested in | panels, dropdowns |
| `manual` | no: only invokers and script | no | must be dismissed on purpose |
| `hint` | yes | only other `hint` ones | tooltips over an open popover |

`popover="manual"` + a `popoverTargetAction="hide"` button inside = closes only with that button.

## The invoker is not a button

```tsx
// entry file, once: popoverTarget and data-popover-hover on any element
import "./popover.js";
// TypeScript: popover-react.d.ts has to be in the project, otherwise popoverTarget on a <td> is a type error
```

```tsx
{/* press. tabIndex: Enter / Space work too */}
<td popoverTarget="cell" tabIndex={0}>a cell</td>
<div id="cell" popover="auto" data-popover className="right">details</div>

{/* hover and keyboard focus. Optional delays in ms: data-popover-hover="show:hide" (default 300:500) */}
<span popoverTarget="card" data-popover-hover>hover me</span>
<div id="card" popover="manual" data-popover>stays open while the pointer is over it</div>
```

## From code

```tsx
const popover = useRef<HTMLDivElement>(null);

<div onClick={(e) => popover.current!.togglePopover({ source: e.currentTarget })}>a div, click me</div>

<div
  ref={popover}
  popover="manual"
  data-popover
  className="right"
  onBeforeToggle={(e) => {
    if (e.newState === "open") load(); // content loaded when it opens
  }}
  onToggle={(e) => setOpen(e.newState === "open")} // after
>
  anchored to the div
</div>;
```

`source` is the element popover.css positions against: one popover shared by many rows, or opening from your
own logic. Also `showPopover({ source })`, `hidePopover()`, `matches(":popover-open")`. Refusing to open:
`preventDefault()` in a native `beforetoggle` listener added through the ref.

## Look

A popover has no look of its own (white box, black border): give it your own class. In your stylesheet:

```css
#p:popover-open {
  display: flex; /* layout only while open */
}
#p::backdrop {
  background: rgb(0 0 0 / 0.4); /* dims the page behind. It stays usable: a popover is not modal */
}
button:has(+ #p:popover-open) {
  background: gold; /* state seen from outside */
}
```

```css
/* animated entry and exit */
#p {
  opacity: 0;
  transition:
    opacity 0.3s,
    display 0.3s allow-discrete,
    overlay 0.3s allow-discrete;
}
#p:popover-open {
  opacity: 1;
}
@starting-style {
  #p:popover-open {
    opacity: 0;
  }
}
```

Keep the popover rendered (do not mount it only while open): the browser hides it, and the exit can animate.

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
