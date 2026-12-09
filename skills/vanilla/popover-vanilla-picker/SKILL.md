---
name: popover-vanilla-picker
description: Picker, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Picker (plain HTML / JavaScript)

A widget opened next to a field to choose a value. A button opens it, it is aligned to the field, choosing a value fills the field and closes it.

Also called: date picker, color picker, emoji picker, popover picker.

Live, with code: [named anchor to the field](https://stopsopa.github.io/popover/demo/vanilla/anchor.html?t=3), [popovertarget](https://stopsopa.github.io/popover/demo/vanilla/declarative.html?t=5).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Load once per page |

## Setup

```html
<link rel="stylesheet" href="popover.css" />

<style>
  /* the anchor is the field, not the button which opens the picker */
  #color {
    anchor-name: --color;
  }
  #color-picker {
    position-anchor: --color;
    padding: 8px;
    border: 1px solid #dadce0;
    border-radius: 8px;
  }
  /* layout only while open: never display on a closed popover */
  #color-picker:popover-open {
    display: grid;
    grid-template-columns: repeat(4, 28px);
    gap: 6px;
  }
  #color-picker button {
    height: 28px;
    border: 0;
    border-radius: 50%;
    cursor: pointer;
  }
</style>

<input id="color" readonly />
<button type="button" popovertarget="color-picker" aria-label="Choose a color">🎨</button>

<div id="color-picker" popover data-popover class="bottom-left">
  <button type="button" data-value="#d93025" style="background: #d93025" aria-label="red"></button>
  <button type="button" data-value="#1a73e8" style="background: #1a73e8" aria-label="blue"></button>
  <button type="button" data-value="#1e8e3e" style="background: #1e8e3e" aria-label="green"></button>
  <button type="button" data-value="#e37400" style="background: #e37400" aria-label="orange"></button>
</div>

<script type="module">
  const input = document.getElementById("color");
  const picker = document.getElementById("color-picker");

  // the only script: choosing a value fills the field and closes the picker
  picker.addEventListener("click", (e) => {
    const option = e.target.closest("[data-value]");
    if (!option) return;
    input.value = option.dataset.value;
    input.dispatchEvent(new Event("change", { bubbles: true }));
    picker.hidePopover();
  });
</script>
```

Native, nothing to write: the button toggles the picker, a click outside and Esc close it, it is above
everything and not cut by `overflow` of the parents.

## Details

- Without the two anchor rules the picker is placed next to the button which opened it. `anchor-name` on the
  field + `position-anchor` on the picker move it to the field, the classes of popover.css still work.
- Open it also when the field gets focus:
  `input.addEventListener("focus", () => picker.showPopover())`.
- The content is yours: a calendar grid, emoji, swatches. Mark the current value when it opens in
  `picker.addEventListener("beforetoggle", (e) => e.newState === "open" && mark())`.
- The same picker for many fields: name the anchors in a scope (`anchor-scope: --color` on the wrapper of each
  field), or open it from script with `picker.showPopover({ source: field })` and no anchor rules.
- A native control is enough (`<input type="date">`, `<input type="color">`): use it, no popover needed.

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
