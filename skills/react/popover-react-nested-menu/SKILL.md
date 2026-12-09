---
name: popover-react-nested-menu
description: Nested menu, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Nested menu (React)

A menu whose items open further menus on the side, any depth: the main menu bar of a site, a dropdown with submenus.

Also called: cascading menu, submenu, flyout menu, multi-level menu, menubar menu, navigation bar dropdown, mega menu.

Live, with code: [menu bar](https://stopsopa.github.io/popover/demo/react/menu.html?t=3), [nested popovers](https://stopsopa.github.io/popover/demo/react/menu.html?t=1), [any depth](https://stopsopa.github.io/popover/demo/react/menu.html?t=2).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Import once, in the entry file |
| [popover.js](popover.js) (+ [popover.ts](popover.ts), [popover.d.ts](popover.d.ts)) | makes `popoverTarget` and `data-popover-hover` work on any element, not only `<button>`. Import once, in the entry file, nothing to call |
| [popover-react.d.ts](popover-react.d.ts) | TypeScript: types of `interestfor` and of `popoverTarget` on any element. Copy it anywhere `tsconfig.json` includes, nothing to import |

`.js` and `.d.ts` are generated from the `.ts` (ES modules). No build step: use the `.js`. TypeScript + bundler: the `.ts` can be used in its place.

## The rule

An `auto` popover placed **inside** another popover (in the DOM) is its child: opening it keeps the parent open,
closing the parent closes the whole branch. Popovers which are not nested close each other. So every level is
rendered inside of the row which opens it. No state for open / closed: the browser keeps it.

## Setup

```tsx
// entry file (main.tsx), once
import "./popover.css";
import "./popover.js"; // rows which are not buttons: popoverTarget, data-popover-hover on <li>
import "interestfor"; // npm install interestfor@latest
// TypeScript: popover-react.d.ts has to be in the project (interestfor, popoverTarget on <li>)
```

```tsx
export default function MenuBar() {
  return (
    <nav
      // a click on a link closes its whole branch
      onClick={(e) => {
        const target = e.target as HTMLElement;
        if (target.closest("[popover] a")) target.closest<HTMLElement>("nav > [popover]")!.hidePopover();
      }}
    >
      {/* down: press, hover or focus */}
      <button popoverTarget="products" popoverTargetAction="show" interestfor="products">
        Products
      </button>
      <ul id="products" className="menu bottom-left" popover="auto" data-popover>
        <li>
          <a href="/compute">Compute</a>
        </li>
        {/* sideways: the next level inside of its row, any depth */}
        <li popoverTarget="storage" data-popover-hover tabIndex={0}>
          Storage
          <ul id="storage" className="menu right-top" popover="auto" data-popover>
            <li>
              <a href="/buckets">Buckets</a>
            </li>
            <li>
              <a href="/disks">Disks</a>
            </li>
          </ul>
        </li>
      </ul>

      <button popoverTarget="docs" popoverTargetAction="show" interestfor="docs">
        Docs
      </button>
      {/* the last item of a bar opens to the left: bottom-right, its submenus left-top */}
      <ul id="docs" className="menu bottom-right" popover="auto" data-popover>
        <li>
          <a href="/guides">Guides</a>
        </li>
      </ul>
    </nav>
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
```

## Details

- JSX: `popover="auto"` (write the value), `popoverTarget`, `popoverTargetAction`, lowercase `interestfor`,
  `className`. Events: `onBeforeToggle`, `onToggle`. Methods through a ref: `ref.current.showPopover()`.
- Top items are `<button>`: `popoverTarget` + `popoverTargetAction="show"` (a press after hover must not close
  it) + `interestfor` (hover, focus). Opening another dropdown closes the previous one.
- Rows with a submenu are `<li popoverTarget="id" data-popover-hover tabIndex={0}>` (press, hover, keyboard
  focus; Enter / Space with `tabIndex`). Delays in ms: `data-popover-hover="show:hide"` (default `300:500`).
- Classes: dropdown `bottom-left`, submenu `right-top`. To the left: `bottom-right` + `left-top`. Any level
  flips to the other side by itself when there is no room.
- Menu from data: a recursive component which renders `<li popoverTarget={id}>` + its `<ul id={id} popover="auto">`
  inside. Ids are global: derive them from the data or `useId()`.
- A single dropdown (no bar): one button and the same tree under it.
- Native: click outside and Esc close the branch, top layer (no portal, no `z-index`).

**`interestfor` polyfill, always.** Native only in Chrome / Edge 142+: `npm install interestfor@latest`, then
`import "interestfor";` once in the entry file. Where it is native it does nothing. Keep it on the newest version.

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
