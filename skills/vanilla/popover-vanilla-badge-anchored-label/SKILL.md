---
name: popover-vanilla-badge-anchored-label
description: Badge / anchored label, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Badge / anchored label (plain HTML / JavaScript)

A label attached to an element, which follows it wherever it moves. CSS anchor positioning alone: no popover, no JavaScript, nothing to load.

Also called: annotation, marker, callout label, pin.

Live, with code: [anchor positioning without a popover](https://stopsopa.github.io/popover/demo/vanilla/anchor.html?t=1), [anchor-scope](https://stopsopa.github.io/popover/demo/vanilla/anchor.html?t=4).

## Files

None: this is CSS only, nothing to copy or load.

## Setup

```html
<style>
  #inbox {
    anchor-name: --inbox;
  }
  #inbox-badge {
    position: absolute;
    position-anchor: --inbox;
    /* its center on the top right corner of the anchor */
    left: anchor(right);
    top: anchor(top);
    translate: -50% -50%;

    padding: 0 6px;
    border-radius: 10px;
    background: #d93025;
    color: #fff;
    font-size: 12px;
  }
</style>

<button id="inbox">Inbox</button>

<span id="inbox-badge">3</span>
```

The badge can be anywhere in the markup (after the anchor, in the same positioned container): it is tied to
the anchor by name, and follows it when the layout changes, on scroll and while it is dragged.

## Placing it

`anchor(<side>)` gives an edge of the anchor: `top` `right` `bottom` `left` `center`, also `start` / `end`.

```css
/* on the right of the anchor, 8px away, tops aligned */
left: calc(anchor(right) + 8px);
top: anchor(top);

/* above, centered */
bottom: calc(anchor(top) + 4px);
justify-self: anchor-center;

/* as wide as the anchor */
width: anchor-size(width);

/* no room on that side: try the opposite one */
position-try-fallbacks: flip-block, flip-inline;
```

## One label per row

The same anchor name in every row would tie all labels to the last row. Keep each name inside of its row:

```html
<style>
  .row {
    anchor-scope: --row;
  }
  .row > span {
    anchor-name: --row;
  }
  .row > em {
    position: absolute;
    position-anchor: --row;
    left: calc(anchor(right) + 8px);
    top: anchor(top);
  }
</style>

<p class="row"><span>anchor 1</span> <em>label 1</em></p>
<p class="row"><span>anchor 2</span> <em>label 2</em></p>
```

## Details

- The label is `position: absolute` (or `fixed`), and the anchor has to be laid out before it: placed earlier
  in the DOM, or outside of the label's containing block.
- A hidden anchor (`display: none`) is no anchor: hide the label with it.
- No `z-index` games needed in most cases, but the label is not in the top layer: a parent with
  `overflow: hidden` cuts it. It has to escape that: make it a popover (`popover="manual"` + `showPopover()`).
- The count changes from script as any text: `badge.textContent = count`, `badge.hidden = count === 0`.
- Browsers: Chrome / Edge 125+, Safari 26+, Firefox 147+ (`anchor-scope`: check caniuse for the project's targets).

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
