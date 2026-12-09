---
name: popover-vanilla-popconfirm
description: Popconfirm, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Popconfirm (plain HTML / JavaScript)

A small question next to a destructive button: yes / no, without covering the page.

Also called: inline confirmation, are you sure? popover, confirm popover.

Live, with code: [popover with buttons inside](https://stopsopa.github.io/popover/demo/vanilla/declarative.html?t=3), [popover.css](https://stopsopa.github.io/popover/demo/vanilla/positions.html?t=2), [one for many rows](https://stopsopa.github.io/popover/demo/vanilla/methods.html?t=2).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Load once per page |

## Setup

```html
<link rel="stylesheet" href="popover.css" />

<button popovertarget="confirm-delete">Delete</button>

<div id="confirm-delete" popover data-popover class="top popconfirm">
  <p>Delete this file?</p>
  <button popovertarget="confirm-delete" popovertargetaction="hide">No</button>
  <button id="confirm-delete-yes">Yes, delete</button>
</div>

<style>
  .popconfirm {
    padding: 12px 16px;
    border: 1px solid #dadce0;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgb(0 0 0 / 0.15);
  }
  .popconfirm p {
    margin: 0 0 8px;
  }
</style>

<script type="module">
  const confirm = document.getElementById("confirm-delete");

  document.getElementById("confirm-delete-yes").addEventListener("click", () => {
    remove();
    confirm.hidePopover();
  });
</script>
```

Native, nothing to write: the button opens it next to itself, "No" closes it (`popovertargetaction="hide"`), and
so do a click outside and Esc (`popover` = `auto`): all of them mean "no".

## Details

- One popconfirm for many rows: one element, each Delete button opens it with
  `confirm.showPopover({ source: button })` (it is placed next to that button), remember the row for "Yes".
- It must be answered, a click outside should not cancel: `popover="manual"` (only its buttons close it).
- Focus on the safe answer when it opens: `autofocus` on the "No" button.
- A question which must block the whole page is a modal dialog, not this.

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
