---
name: popover-react-tooltip
description: Tooltip, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Tooltip (React)

Short text label of a control, shown on hover and keyboard focus. Never interactive content (that is a hover card or a toggletip).

Also called: hint, infotip, title tip, hover text.

Live, with code: [button, link and span](https://stopsopa.github.io/popover/demo/react/tooltips.html?t=4), [toolbar, shared tooltips](https://stopsopa.github.io/popover/demo/react/tooltips.html?t=1), [popover="hint"](https://stopsopa.github.io/popover/demo/react/tooltips.html?t=3).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Import once, in the entry file |
| [popover.js](popover.js) (+ [popover.ts](popover.ts), [popover.d.ts](popover.d.ts)) | makes `popoverTarget` and `data-popover-hover` work on any element, not only `<button>`. Import once, in the entry file, nothing to call |
| [popover-react.d.ts](popover-react.d.ts) | TypeScript: types of `interestfor` and of `popoverTarget` on any element. Copy it anywhere `tsconfig.json` includes, nothing to import |

`.js` and `.d.ts` are generated from the `.ts` (ES modules). No build step: use the `.js`. TypeScript + bundler: the `.ts` can be used in its place.

## Setup

```tsx
// entry file (main.tsx), once
import "./popover.css";
import "interestfor"; // npm install interestfor@latest
import "./popover.js"; // only when a tooltip sits on something else than <button> / <a href>
```

```tsx
export default function Toolbar() {
  return (
    <>
      {/* a button or a link: interestfor="id of the tooltip" */}
      <button interestfor="tip-save">Save</button>
      <a href="/docs" interestfor="tip-docs">Docs</a>

      {/* any other element: popoverTarget + data-popover-hover. tabIndex: Tab reaches it, shown on focus too */}
      <span popoverTarget="tip-status" data-popover-hover tabIndex={0} aria-describedby="tip-status">
        Draft
      </span>

      {/* the tooltips: popover="hint" data-popover + where */}
      <span id="tip-save" popover="hint" data-popover className="bottom tooltip">Saves the project</span>
      <span id="tip-docs" popover="hint" data-popover className="bottom tooltip">Opens the documentation</span>
      <span id="tip-status" popover="hint" data-popover className="bottom tooltip">Not published yet</span>
    </>
  );
}
```

```css
.tooltip {
  border: 0;
  border-radius: 4px;
  padding: 4px 8px;
  background: #3c4043;
  color: #fff;
  font-size: 12px;
  --popover-offset: 6px;
}
```

## Details

- `interestfor` (lowercase) works on `<button>` and `<a href>`: hover, keyboard focus, long press. Everything
  else: `popoverTarget` + `data-popover-hover` (mouse hover and `:focus-visible`; an element which is not
  focusable needs `tabIndex={0}`). Optional delays in ms: `data-popover-hover="show:hide"` (default `300:500`).
- TypeScript: without `popover-react.d.ts` in the project `interestfor` and `popoverTarget` on a `<span>` are
  type errors.
- `popover="hint"`: closes on click outside and Esc, and does not close an open menu or panel (`auto`
  popovers), only other hints.
- One tooltip for many buttons: several invokers with the same id, it is placed next to the hovered one. Ids
  are global: in a component rendered many times build them with `useId()`.
- Icon-only button: give it `aria-label`, the tooltip is not its accessible name.
- Delays: popover.css gives 0.3s to show and to hide, and no delay between neighbours once one is shown. To
  change, set both (the second one is for the polyfill): `interest-delay-start: 1s; --interest-delay-start: 1s;`
  (the same for `-end`) on the element with `interestfor`.
- A popover has no look of its own (white box, black border): give it your own class. With gcp-css (https://github.com/stopsopa/gcp-css): `className="bottom gcp-tooltip"`.
- Opened by a press instead of hover: that is a toggletip, `<button popoverTarget="id">` + `popover="auto"`.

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
