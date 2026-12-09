---
name: popover-vanilla-non-modal-dialog
description: Non-modal dialog, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Non-modal dialog (plain HTML / JavaScript)

A window or panel which stays open while the user keeps working with the rest of the page: filters, a chat, an inspector. Closed only on purpose.

Also called: panel, inspector, floating window, side sheet, drawer (non-modal).

Live, with code: [backdrop="false"](https://stopsopa.github.io/popover/demo/vanilla/modal.html?t=2), [popover="manual"](https://stopsopa.github.io/popover/demo/vanilla/declarative.html?t=6), [closed only from inside](https://stopsopa.github.io/popover/demo/vanilla/declarative.html?t=7).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [modal.js](modal.js) (+ [modal.ts](modal.ts), [modal.d.ts](modal.d.ts)) | the `<popover-modal>` element. Load once per page. No stylesheet: the look is inside of the element |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Load once per page |

`.js` and `.d.ts` are generated from the `.ts` (ES modules). No build step: use the `.js`. TypeScript + bundler: the `.ts` can be used in its place.

Two ways. A ready window (title, ×, scrolling content, footer): **A**. A bare panel with your own look: **B**.

## A. A window: `<popover-modal backdrop="false">`

Files: modal.js.

```html
<script type="module" src="modal.js"></script>
<style>
  /* until modal.js is loaded: keep the content out of the page */
  popover-modal:not(:defined) {
    display: none;
  }
</style>

<button popovertarget="inspector">Inspector</button>

<popover-modal id="inspector" header="Inspector" width="320px" backdrop="false" animation="fade">
  <p>The page behind can be clicked, scrolled and typed into.</p>
  <button slot="footer" popovertarget="inspector" popovertargetaction="hide">Close</button>
</popover-modal>
```

- `backdrop="false"`: no dimmed layer, nothing is blocked, focus is not moved or kept inside.
- The button toggles it (it stays clickable). Esc and × close it too. `close-button="false"`: no ×.
- Attributes: `header="text"` (or `<span slot="header">`), `width` (any css length), `animation` (`none`
  default, `scale`, `fade`, `slide-up`, `slide-down`), `buttons` (footer: `right` default, `left`, `center`,
  `between`), `open`. Slots: `header`, `footer`, the rest is the content (scrolls when taller than the window).
- From script: `panel.show()`, `close()`, `toggle()`, `panel.open`. Esc and × ask first: a cancelable `close`
  event (`event.detail.reason`: `escape` | `close-button`), `preventDefault()` keeps it open. After any change:
  `toggle` (`event.newState`).
- It is centered in the window. Somewhere else, e.g. docked to the right:
  `#inspector::part(dialog) { position: fixed; inset: 16px 16px 16px auto; max-height: none; }`.
- Look: `--modal-background`, `--modal-color`, `--modal-border`, `--modal-radius`, `--modal-shadow`,
  `--modal-padding` on the element, and `::part(dialog | header | close | body | footer)`.

## B. A bare panel: `popover="manual"`

Files: popover.css (only to place it next to its button).

```html
<link rel="stylesheet" href="popover.css" />

<!-- show: pressing it again does not close the panel -->
<button popovertarget="filters" popovertargetaction="show">Filters</button>

<div id="filters" popover="manual" data-popover class="bottom-left">
  ...
  <button popovertarget="filters" popovertargetaction="hide">Close</button>
</div>
```

- `manual`: no click-outside, no Esc, it does not close other popovers and they do not close it. Only invokers
  and script (`showPopover()`, `hidePopover()`, `togglePopover()`) close it.
- Not next to a button but in a corner of the window: drop `data-popover` and the class, and
  `#filters { inset: auto 16px 16px auto; margin: 0; }` (a popover is `position: fixed`).
- A panel has no look of its own (white box, black border): style it yourself. Top layer: no `z-index`.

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
