---
name: popover-vanilla-popover
description: Popover, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Popover (plain HTML / JavaScript)

Non-modal floating panel next to the element which opened it, with any content.

Also called: popup, flyout, callout, popup panel, bubble.

Live, with code: [positioned](https://stopsopa.github.io/popover/demo/vanilla/declarative.html?t=5), [close button](https://stopsopa.github.io/popover/demo/vanilla/declarative.html?t=3), [auto](https://stopsopa.github.io/popover/demo/vanilla/declarative.html?t=4), [methods](https://stopsopa.github.io/popover/demo/vanilla/methods.html?t=1), [animation](https://stopsopa.github.io/popover/demo/vanilla/styling.html?t=3).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Load once per page |
| [popover.js](popover.js) (+ [popover.ts](popover.ts), [popover.d.ts](popover.d.ts)) | `popovertarget` and `data-popover-hover` on any element, not only `<button>`. Load once per page, nothing to call |

`.js` and `.d.ts` are generated from the `.ts` (ES modules). No build step: use the `.js`. TypeScript + bundler: the `.ts` can be used in its place.

## Setup

```html
<link rel="stylesheet" href="popover.css" />

<button popovertarget="info">Toggle</button>

<div id="info" popover data-popover class="bottom-left">
  Content
  <button popovertarget="info" popovertargetaction="hide">Close</button>
</div>
```

No JavaScript. Native: click outside and Esc close it, it is above everything (top layer).

- `popovertarget` works natively on `<button>` and `<input>`. `popovertargetaction`: `toggle` (default), `show`, `hide`.
- `data-popover` turns on popover.css: the popover is placed next to the element which opened it.

**Where it appears**: a class on the `data-popover` element, none = `top`.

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

`popover="manual"` + a `popovertargetaction="hide"` button inside = closes only with that button.

## The invoker is not a button: popover.js

```html
<script type="module" src="popover.js"></script>

<!-- press. tabindex="0": Enter / Space work too -->
<td popovertarget="cell" tabindex="0">a cell</td>
<div id="cell" popover data-popover class="right">details</div>

<!-- hover and keyboard focus. Optional delays in ms: data-popover-hover="show:hide" (default 300:500) -->
<span popovertarget="card" data-popover-hover>hover me</span>
<div id="card" popover="manual" data-popover>stays open while the pointer is over it</div>
```

## From JavaScript

```js
popover.showPopover({ source: anchor }); // also togglePopover({ source }), hidePopover()
popover.matches(":popover-open"); // is it open

popover.addEventListener("beforetoggle", (e) => {
  if (e.newState === "open" && !allowed) e.preventDefault(); // refuse to open
  if (e.newState === "open") load(popover); // content loaded when it opens
});
popover.addEventListener("toggle", (e) => {}); // after: e.newState "open" | "closed"
```

`source` is the element popover.css positions against: one popover shared by many rows, or opening from your
own logic.

## Look

A popover has no look of its own (white box, black border): give it your own class.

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

The anchor is another element than the invoker: `#field { anchor-name: --field; }` +
`#p { position-anchor: --field; }`, the classes of popover.css still work.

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
