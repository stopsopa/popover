---
name: popover-vanilla-coach-mark
description: Coach mark, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Coach mark (plain HTML / JavaScript)

A bubble pointing at a part of the UI to explain it, one step after another, with the rest of the page dimmed.

Also called: onboarding tour, product tour, spotlight, teaching bubble, feature callout.

Live, with code: [showPopover({ source })](https://stopsopa.github.io/popover/demo/vanilla/methods.html?t=2), [popover="manual"](https://stopsopa.github.io/popover/demo/vanilla/declarative.html?t=6), [::backdrop](https://stopsopa.github.io/popover/demo/vanilla/styling.html?t=1).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Load once per page |

## Setup

One bubble, moved from one element to the next.

```html
<link rel="stylesheet" href="popover.css" />

<button id="new">New</button>
<input id="search" placeholder="Search" />

<div id="tour" popover="manual" data-popover class="bottom coach">
  <p id="tour-text"></p>
  <button id="tour-skip">Skip</button>
  <button id="tour-next">Next</button>
</div>

<style>
  .coach {
    max-width: 260px;
    padding: 12px 16px;
    border: 0;
    border-radius: 8px;
    background: #1a73e8;
    color: #fff;
  }
  /* dims the page behind the bubble */
  .coach::backdrop {
    background: rgb(0 0 0 / 0.4);
  }
</style>

<script type="module">
  const steps = [
    { target: "#new", text: "Start here: create your first project." },
    { target: "#search", text: "Find anything with the search." },
  ];

  const tour = document.getElementById("tour");
  let step = -1;

  function go(index) {
    step = index;
    tour.hidePopover(); // a popover is anchored when it is shown: hide, then show at the next element
    if (!steps[step]) return; // the end
    document.getElementById("tour-text").textContent = steps[step].text;
    document.getElementById("tour-next").textContent = steps[step + 1] ? "Next" : "Done";
    // source: the element popover.css places the bubble against
    tour.showPopover({ source: document.querySelector(steps[step].target) });
  }

  document.getElementById("tour-next").addEventListener("click", () => go(step + 1));
  document.getElementById("tour-skip").addEventListener("click", () => go(steps.length));

  go(0);
</script>
```

## Details

- `popover="manual"`: no click-outside and no Esc, it does not close other popovers. Only the buttons of the
  bubble move or end the tour.
- `showPopover({ source })`: the anchor of this step. The class says on which side (`bottom`, `right`,
  `top-left` ...), and it flips by itself when there is no room. A different side per step: change the class
  before showing.
- `::backdrop` only dims: a popover is never modal, the page behind can still be clicked and scrolled. That
  must not happen: use a modal dialog instead.
- The target can be out of view: `target.scrollIntoView({ block: "center" })` before showing.
- Remember that the tour was seen (`localStorage`) before calling `go(0)`.
- A single hint for one feature: the same, with one step.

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
