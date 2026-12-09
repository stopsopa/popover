---
name: popover-react-coach-mark
description: Coach mark, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Coach mark (React)

A bubble pointing at a part of the UI to explain it, one step after another, with the rest of the page dimmed.

Also called: onboarding tour, product tour, spotlight, teaching bubble, feature callout.

Live, with code: [showPopover({ source })](https://stopsopa.github.io/popover/demo/react/methods.html?t=2), [popover="manual"](https://stopsopa.github.io/popover/demo/react/declarative.html?t=6), [::backdrop](https://stopsopa.github.io/popover/demo/react/styling.html?t=1).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Import once, in the entry file |

## Setup

One bubble, moved from one element to the next.

```tsx
// entry file (main.tsx), once
import "./popover.css";
```

```tsx
import { useEffect, useRef, useState } from "react";

const steps = [
  { target: "#new", text: "Start here: create your first project." },
  { target: "#search", text: "Find anything with the search." },
];

export default function Tour() {
  const tour = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const current = steps[step]; // undefined: the end

  useEffect(() => {
    const bubble = tour.current!;
    // a popover is anchored when it is shown: hide, then show at the next element
    bubble.hidePopover();
    const target = current && document.querySelector<HTMLElement>(current.target);
    // source: the element popover.css places the bubble against
    if (target) bubble.showPopover({ source: target });
    return () => bubble.hidePopover();
  }, [current]);

  return (
    <div ref={tour} popover="manual" data-popover className="bottom coach">
      <p>{current?.text}</p>
      <button onClick={() => setStep(steps.length)}>Skip</button>
      <button onClick={() => setStep(step + 1)}>{steps[step + 1] ? "Next" : "Done"}</button>
    </div>
  );
}
```

```css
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
```

Render `<Tour />` once, anywhere (top layer: no portal). The targets are found by selector, so they can live
in any component; they have to be in the DOM when their step starts.

## Details

- `popover="manual"`: no click-outside and no Esc, it does not close other popovers. Only the buttons of the
  bubble move or end the tour.
- `showPopover({ source })`: the anchor of this step. The class says on which side (`bottom`, `right`,
  `top-left` ...), and it flips by itself when there is no room. A different side per step: a `className` from
  the step.
- `::backdrop` only dims: a popover is never modal, the page behind can still be clicked and scrolled. That
  must not happen: use a modal dialog instead.
- The target can be out of view: `target.scrollIntoView({ block: "center" })` before showing.
- Remember that the tour was seen (`localStorage`) and start with `useState(seen ? steps.length : 0)`.
- A single hint for one feature: the same, with one step.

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
