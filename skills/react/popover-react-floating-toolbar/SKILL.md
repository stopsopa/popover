---
name: popover-react-floating-toolbar
description: Floating toolbar, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Floating toolbar (React)

A row of icon buttons, each with its tooltip, optionally floating next to the element it works on.

Also called: formatting toolbar, selection toolbar, inline toolbar, bubble menu.

Live, with code: [toolbar with shared tooltips](https://stopsopa.github.io/popover/demo/react/tooltips.html?t=1), [{ source }](https://stopsopa.github.io/popover/demo/react/methods.html?t=2).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [popover.css](popover.css) | placement next to the anchor (`data-popover` + a class), flipping at the edges, hover delays. Import once, in the entry file |
| [popover-react.d.ts](popover-react.d.ts) | TypeScript: types of `interestfor` and of `popoverTarget` on any element. Copy it anywhere `tsconfig.json` includes, nothing to import |

## Setup

```tsx
// entry file (main.tsx), once
import "./popover.css";
import "interestfor"; // npm install interestfor@latest
// TypeScript: popover-react.d.ts has to be in the project (interestfor)
```

```tsx
import { useEffect, useRef } from "react";

const commands = [
  { name: "bold", label: "Bold", icon: <b>B</b> },
  { name: "italic", label: "Italic", icon: <i>I</i> },
  { name: "link", label: "Link", icon: "🔗" },
];

export default function Editor({ run }: { run: (command: string) => void }) {
  const toolbar = useRef<HTMLDivElement>(null);
  const paragraph = useRef<HTMLParagraphElement>(null);

  // manual: it closes only when you say so
  useEffect(() => {
    const close = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!toolbar.current!.contains(target) && !paragraph.current!.contains(target)) {
        toolbar.current!.hidePopover();
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  return (
    <>
      <p
        ref={paragraph}
        tabIndex={0}
        onClick={(e) => {
          toolbar.current!.hidePopover();
          // source: the element popover.css places the toolbar against
          toolbar.current!.showPopover({ source: e.currentTarget });
        }}
      >
        Click this paragraph to format it.
      </p>

      {/* the toolbar: a popover shown next to the element it works on */}
      <div ref={toolbar} popover="manual" data-popover className="top toolbar" role="toolbar">
        {commands.map((command) => (
          <button
            key={command.name}
            interestfor={`tip-${command.name}`}
            aria-label={command.label}
            onClick={() => run(command.name)}
          >
            {command.icon}
          </button>
        ))}
      </div>

      {/* the tooltips: popover="hint", so they do not close anything */}
      {commands.map((command) => (
        <span key={command.name} id={`tip-${command.name}`} popover="hint" data-popover className="bottom tooltip">
          {command.label}
        </span>
      ))}
    </>
  );
}
```

```css
.toolbar {
  padding: 4px;
  border: 1px solid #dadce0;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.15);
  --popover-offset: 6px;
}
/* layout only while open: never display on a closed popover */
.toolbar:popover-open {
  display: flex;
  gap: 2px;
}
.tooltip {
  border: 0;
  border-radius: 4px;
  padding: 4px 8px;
  background: #3c4043;
  color: #fff;
  font-size: 12px;
}
```

## Details

- JSX: `popover="auto"` (write the value), `popoverTarget`, `popoverTargetAction`, lowercase `interestfor`,
  `className`. Events: `onBeforeToggle`, `onToggle`. Methods through a ref: `ref.current.showPopover()`.
- Tooltips: `interestfor="id"` on each `<button>` (hover, keyboard focus, long press) + a `popover="hint"`.
  Once one tooltip is shown the neighbours open with no delay (popover.css). `aria-label` on icon-only buttons.
  One set of tooltips serves every toolbar of the page (ids are global: render them once).
- A toolbar which is always in the page (not floating): only the buttons and the tooltips, no popover around
  them, no refs, no effect.
- The floating one is `popover="manual"`: using its buttons, opening a tooltip or another popover does not
  close it. No portal: it is in the top layer.
- `showPopover({ source })` needs an element. For a text selection wrap it or use the block which contains it.
- A button of the toolbar which opens a menu: `popoverTarget` + a popover with `className="bottom-left"`.
- Delays: popover.css gives 0.3s to show and to hide, and no delay between neighbours once one is shown. To
  change, set both (the second one is for the polyfill): `interest-delay-start: 1s; --interest-delay-start: 1s;`
  (the same for `-end`) on the element with `interestfor`.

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
