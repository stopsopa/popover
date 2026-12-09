---
name: popover-vanilla-hamburger-menu
description: Hamburger menu, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Hamburger menu (plain HTML / JavaScript)

A ☰ button opening the navigation of the site, with sections which open further levels.

Also called: burger menu, navigation menu, mobile nav, off-canvas menu.

Live, with code: [burger menu, any depth](https://stopsopa.github.io/popover/demo/vanilla/menu.html?t=2), [:has(+ :popover-open)](https://stopsopa.github.io/popover/demo/vanilla/styling.html?t=2).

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
<script type="module" src="popover.js"></script>

<button class="burger" popovertarget="nav" aria-label="Menu"><span></span><span></span><span></span></button>

<!-- the menu right after its button: the css of the burger looks at the next element -->
<ul id="nav" class="menu bottom-left" popover data-popover>
  <li><a href="/">Home</a></li>
  <!-- every level: an auto popover inside of the row which opens it -->
  <li popovertarget="nav-products" tabindex="0">
    Products
    <ul id="nav-products" class="menu right-top" popover data-popover>
      <li><a href="/compute">Compute</a></li>
      <li popovertarget="nav-storage" tabindex="0">
        Storage
        <ul id="nav-storage" class="menu right-top" popover data-popover>
          <li><a href="/buckets">Buckets</a></li>
        </ul>
      </li>
    </ul>
  </li>
</ul>

<style>
.burger {
  width: 40px;
  height: 40px;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  padding: 0 9px;
  border: 1px solid #dadce0;
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
}
.burger span {
  height: 2px;
  border-radius: 2px;
  background: #1d1d1f;
  transition:
    transform 0.3s,
    opacity 0.3s;
}
/* burger -> x while the menu (the next element) is open: CSS only */
.burger:has(+ :popover-open) span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.burger:has(+ :popover-open) span:nth-child(2) {
  opacity: 0;
}
.burger:has(+ :popover-open) span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}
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
.menu > li[popovertarget]::after {
  content: "›";
  float: right;
}
</style>

<script type="module">
  const nav = document.getElementById("nav");

  // the only script: a click on a link closes the whole tree
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) nav.hidePopover();
  });
</script>
```

## Details

- The rule which makes it work: an `auto` popover placed inside another popover (in the DOM) is its child.
  Opening it keeps the parent open, closing the parent closes the whole branch.
- Rows which open a level are `<li popovertarget="id" tabindex="0">`: handled by popover.js (press, Enter /
  Space). Add `data-popover-hover` to open them on hover too (desktop).
- Every level is `right-top`; near the right edge of the window it flips to the left by itself. The first
  level under a burger in the right corner: `bottom-right`.
- The burger turns into × with CSS only (`:has(+ :popover-open)`), no class toggled from script.
- Native: the button toggles the menu, click outside and Esc close it, top layer (no `z-index`).
- A panel sliding in from the side instead of a dropdown: drop `data-popover` and the position class from the
  first level and place it yourself (`inset: 0 auto 0 0; margin: 0; height: 100%`), animated with a transition
  of `translate` + `display` and `overlay` (`allow-discrete`) and `@starting-style`.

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
