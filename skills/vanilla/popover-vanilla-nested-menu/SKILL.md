---
name: popover-vanilla-nested-menu
description: Nested menu, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Nested menu (plain HTML / JavaScript)

A menu whose items open further menus on the side, any depth: the main menu bar of a site, a dropdown with submenus.

Also called: cascading menu, submenu, flyout menu, multi-level menu, menubar menu, navigation bar dropdown, mega menu.

Live, with code: [menu bar](https://stopsopa.github.io/popover/demo/vanilla/menu.html?t=3), [nested popovers](https://stopsopa.github.io/popover/demo/vanilla/menu.html?t=1), [any depth](https://stopsopa.github.io/popover/demo/vanilla/menu.html?t=2).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Load once per page |
| [popover.js](popover.js) (+ [popover.ts](popover.ts), [popover.d.ts](popover.d.ts)) | `popovertarget` and `data-popover-hover` on any element, not only `<button>`. Load once per page, nothing to call |

`.js` and `.d.ts` are generated from the `.ts` (ES modules). No build step: use the `.js`. TypeScript + bundler: the `.ts` can be used in its place.

## The rule

An `auto` popover placed **inside** another popover (in the DOM) is its child: opening it keeps the parent open,
closing the parent closes the whole branch. Popovers which are not nested close each other. So every level
lives inside of the row which opens it.

## Setup

```html
<link rel="stylesheet" href="popover.css" />
<script type="module" src="popover.js"></script>
<script type="module" src="https://cdn.jsdelivr.net/npm/interestfor/src/interestfor.min.js"></script>

<nav id="bar">
  <!-- down: press, hover or focus -->
  <button popovertarget="products" popovertargetaction="show" interestfor="products">Products</button>
  <ul id="products" class="menu bottom-left" popover data-popover>
    <li><a href="/compute">Compute</a></li>
    <!-- sideways: the next level inside of its row, any depth. popover.js -->
    <li popovertarget="storage" data-popover-hover tabindex="0">
      Storage
      <ul id="storage" class="menu right-top" popover data-popover>
        <li><a href="/buckets">Buckets</a></li>
        <li><a href="/disks">Disks</a></li>
      </ul>
    </li>
  </ul>

  <button popovertarget="docs" popovertargetaction="show" interestfor="docs">Docs</button>
  <!-- the last item of a bar opens to the left: bottom-right, its submenus left-top -->
  <ul id="docs" class="menu bottom-right" popover data-popover>
    <li><a href="/guides">Guides</a></li>
  </ul>
</nav>

<style>
.menu {
  list-style: none;
  margin: 0;
  padding: 4px;
  min-width: 150px;
  --popover-offset: 2px;
}
/* rows, never the nested popovers (see the rule about display) */
.menu > li {
  padding: 6px 12px;
  cursor: pointer;
}
.menu > li:hover {
  background: #f1f3f4;
}
/* arrow of a row which opens a submenu */
.menu > li[popovertarget]::after {
  content: "›";
  float: right;
}
/* the top item while its dropdown (the next element) is open */
nav > button:has(+ :popover-open) {
  background: #e8f0fe;
}
</style>

<script type="module">
  // the only script: a click on a link closes its whole branch
  document.getElementById("bar").addEventListener("click", (e) => {
    if (e.target.closest("[popover] a")) e.target.closest("nav > [popover]").hidePopover();
  });
</script>
```

## Details

- Top items are `<button>`: `popovertarget` + `popovertargetaction="show"` (a press after hover must not close
  it) + `interestfor` (hover, focus). Opening another dropdown closes the previous one.
- Rows with a submenu are `<li popovertarget="id" data-popover-hover tabindex="0">`: handled by popover.js
  (press, hover, keyboard focus; Enter / Space with `tabindex`). Delays in ms: `data-popover-hover="show:hide"`
  (default `300:500`).
- Classes: dropdown `bottom-left`, submenu `right-top`. To the left: `bottom-right` + `left-top`. Any level
  flips to the other side by itself when there is no room.
- Only buttons, no popover.js: a submenu can also be opened by
  `<button popovertarget="sub" popovertargetaction="show" interestfor="sub">` placed inside of the parent popover.
- A single dropdown (no bar): one button and the same tree under it.
- Native: click outside and Esc close the branch, top layer (no `z-index`).

**`interestfor` polyfill, always.** Native only in Chrome / Edge 142+. Load it on every page which uses
`interestfor`, where it is native it does nothing. Always the newest version (no version in the url), never a
pinned copy:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/interestfor/src/interestfor.min.js"></script>
```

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
