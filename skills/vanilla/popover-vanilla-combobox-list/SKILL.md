---
name: popover-vanilla-combobox-list
description: Combobox list, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Combobox list (plain HTML / JavaScript)

A list of options under a text field, filtered while typing. It is opened by typing, not by a button, and sticks to the field.

Also called: autocomplete, typeahead, suggestions, custom select, listbox.

Live, with code: [anchored by name](https://stopsopa.github.io/popover/demo/vanilla/anchor.html?t=3), [showPopover()](https://stopsopa.github.io/popover/demo/vanilla/methods.html?t=1), [loaded when it opens](https://stopsopa.github.io/popover/demo/vanilla/methods.html?t=5).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Load once per page |

## Setup

```html
<link rel="stylesheet" href="popover.css" />

<style>
  /* no invoker button: the field is the anchor, by name */
  #city {
    anchor-name: --city;
  }
  #city-list {
    position-anchor: --city;
    min-width: anchor-size(width); /* at least as wide as the field */
    max-height: 240px;
    overflow: auto;
    list-style: none;
    margin: 0;
    padding: 4px;
    --popover-offset: 2px;
  }
  #city-list li {
    padding: 6px 12px;
    cursor: pointer;
  }
  #city-list li:hover {
    background: #f1f3f4;
  }
</style>

<input id="city" autocomplete="off" />

<ul id="city-list" popover data-popover class="bottom-left"></ul>

<script type="module">
  const input = document.getElementById("city");
  const list = document.getElementById("city-list");

  input.addEventListener("input", async () => {
    const items = await search(input.value);
    list.replaceChildren(
      ...items.map((text) => {
        const li = document.createElement("li");
        li.textContent = text; // text, never innerHTML
        return li;
      }),
    );
    list.togglePopover(items.length > 0); // true: show, false: hide. Safe when it is already in that state
  });

  list.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;
    input.value = li.textContent;
    list.hidePopover();
  });
</script>
```

## Details

- `anchor-name` on the field + `position-anchor` on the list: the classes of popover.css work against the
  field. `bottom-left` = under it, left edges aligned; no room below: it flips above by itself.
- `popover` (= `auto`): a click outside and Esc close the list, natively. Opening it does not move focus: the
  user keeps typing.
- Several comboboxes on a page: a different anchor name for each, or, in repeated rows, the same name with
  `anchor-scope: --city` on the wrapper of each row.
- Not from the Popover API, yours to write: arrow keys / Enter over the options and the aria roles
  (`role="combobox"` + `aria-expanded` + `aria-controls` on the input, `role="listbox"` / `role="option"`).
- A fixed short list with no filtering: use `<select>` or `<datalist>`.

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
