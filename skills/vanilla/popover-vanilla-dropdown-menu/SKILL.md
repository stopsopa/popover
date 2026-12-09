---
name: popover-vanilla-dropdown-menu
description: Dropdown menu, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Dropdown menu (plain HTML / JavaScript)

A button opening a list of actions or links under it. One level: for submenus use the nested menu.

Also called: menu button, action menu, kebab menu (⋮), overflow menu (⋯), more actions, split button menu.

Live, with code: [positioned popover](https://stopsopa.github.io/popover/demo/vanilla/declarative.html?t=5), [a click on a link closes it](https://stopsopa.github.io/popover/demo/vanilla/menu.html?t=1), [one menu for many rows](https://stopsopa.github.io/popover/demo/vanilla/methods.html?t=2).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Load once per page |

## Setup

```html
<link rel="stylesheet" href="popover.css" />

<button popovertarget="actions">Actions</button>

<ul id="actions" class="menu bottom-left" popover data-popover>
  <li><a href="/edit">Edit</a></li>
  <li><button type="button" data-action="duplicate">Duplicate</button></li>
  <li><button type="button" data-action="delete">Delete</button></li>
</ul>

<style>
  .menu {
    list-style: none;
    margin: 0;
    padding: 4px;
    min-width: 150px;
    border: 1px solid #dadce0;
    border-radius: 6px;
    --popover-offset: 2px;
  }
  .menu :is(a, button) {
    display: block;
    width: 100%;
    padding: 6px 12px;
    border: 0;
    background: none;
    text-align: start;
    color: inherit;
    text-decoration: none;
    cursor: pointer;
  }
  .menu :is(a, button):hover {
    background: #f1f3f4;
  }
  /* the button while its menu (the next element) is open */
  button:has(+ .menu:popover-open) {
    background: #e8f0fe;
  }
</style>

<script type="module">
  const menu = document.getElementById("actions");

  // the only script: choosing an item closes the menu
  menu.addEventListener("click", (e) => {
    const item = e.target.closest("a, button");
    if (!item) return;
    if (item.dataset.action) run(item.dataset.action);
    menu.hidePopover();
  });
</script>
```

Native, nothing to write: the button toggles the menu, a click outside and Esc close it, opening another menu
closes this one, Tab walks through the items.

## Details

- `bottom-left` = below the button, left edges aligned. Aligned to the right edge (a ⋯ button at the end of a
  row): `bottom-right`. No room below: it flips above by itself.
- One menu for all rows of a table: one `<ul popover>`, opened from the pressed button with
  `menu.showPopover({ source: button })` (remember the row, the menu is placed next to that button).
- Open on hover / focus too: add `popovertargetaction="show" interestfor="actions"` to the button and load the
  polyfill `<script type="module" src="https://cdn.jsdelivr.net/npm/interestfor/src/interestfor.min.js"></script>`
  (native only in Chrome / Edge 142+, always the newest version).
- Items which open further levels: that is the nested menu.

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
