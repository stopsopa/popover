---
name: popover-vanilla-hover-card
description: Hover card, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Hover card (plain HTML / JavaScript)

A larger preview shown on hover or focus of a link or a name. The user can move the pointer into it and use what is inside.

Also called: preview card, link preview, peek, profile card, rich tooltip.

Live, with code: [interestfor on a link](https://stopsopa.github.io/popover/demo/vanilla/anchors.html?t=1), [side by side](https://stopsopa.github.io/popover/demo/vanilla/hover.html?t=3), [delays](https://stopsopa.github.io/popover/demo/vanilla/hover.html?t=4), [interest event](https://stopsopa.github.io/popover/demo/vanilla/methods.html?t=6).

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
<script type="module" src="https://cdn.jsdelivr.net/npm/interestfor/src/interestfor.min.js"></script>

<!-- the click still follows the link -->
<a href="/users/ada" interestfor="card-ada">Ada Lovelace</a>

<div id="card-ada" popover="hint" data-popover class="bottom-left card">
  <strong>Ada Lovelace</strong><br />
  Mathematician
  <a href="/users/ada/follow">Follow</a>
</div>

<style>
  .card {
    border: 1px solid #dadce0;
    border-radius: 8px;
    padding: 12px 16px;
    box-shadow: 0 2px 6px rgb(0 0 0 / 0.15);
  }
</style>
```

No JavaScript of your own.

## Details

- `interestfor` is native on `<button>` and `<a href>`: hover, keyboard focus, long press.
- The card stays open while the pointer is over it: its content can be interactive.
- `popover="hint"`: closes on click outside and Esc, does not close an open menu or panel.
- Also on press of the same button: `popovertarget="x" popovertargetaction="show" interestfor="x"` (`show`, so
  a press after hover does not close it).
- Delays: popover.css gives 0.3s to show and to hide, and no delay between neighbours once one is shown. To
  change, set both (the second one is for the polyfill): `interest-delay-start: 1s; --interest-delay-start: 1s;`
  (the same for `-end`) on the element with `interestfor`. A longer start (0.5s to 1s) keeps a passing mouse from opening cards.
- Content loaded when it shows:
  `card.addEventListener("interest", (e) => load(card, e.source))` (`e.source` = the invoker; also `loseinterest`).
- A popover has no look of its own (white box, black border): give it your own class.

**`interestfor` polyfill, always.** Native only in Chrome / Edge 142+. Load it on every page which uses
`interestfor`, where it is native it does nothing. Always the newest version (no version in the url), never a
pinned copy:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/interestfor/src/interestfor.min.js"></script>
```

## The name is not a link or a button: popover.js

```html
<script type="module" src="popover.js"></script>

<!-- delays in ms: data-popover-hover="show:hide" (default 300:500). tabindex="0": shown on keyboard focus too -->
<span popovertarget="card-bob" data-popover-hover="500:500" tabindex="0">Bob</span>
<div id="card-bob" popover="manual" data-popover class="bottom-left card">stays open while the pointer is over it</div>
```

Prefer `interestfor` on `<button>` / `<a href>`, `data-popover-hover` for everything else.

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
