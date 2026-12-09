---
name: popover-react-badge-anchored-label
description: Badge / anchored label, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Badge / anchored label (React)

A label attached to an element, which follows it wherever it moves. CSS anchor positioning alone: no popover, no JavaScript, nothing to load.

Also called: annotation, marker, callout label, pin.

Live, with code: [anchor positioning without a popover](https://stopsopa.github.io/popover/demo/react/anchor.html?t=1), [anchor-scope](https://stopsopa.github.io/popover/demo/react/anchor.html?t=4).

## Files

None: this is CSS only, nothing to copy or load.

## Setup

Plain markup + CSS, nothing to import.

```tsx
export default function Inbox({ count }: { count: number }) {
  return (
    <span className="inbox">
      <button className="inbox-button">Inbox</button>

      {count > 0 && <span className="inbox-badge">{count}</span>}
    </span>
  );
}
```

```css
/* one instance of the component = one scope: the anchor name can repeat on the page */
.inbox {
  anchor-scope: --inbox;
}
.inbox-button {
  anchor-name: --inbox;
}
.inbox-badge {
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
```

The badge is tied to the anchor by name, not by its place in the tree, and follows it when the layout changes,
on scroll and while it is dragged. No refs, no measuring, no effect.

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

A component rendered many times repeats its anchor name: without a scope all labels are tied to the last one.
`anchor-scope` on the wrapper of each instance (as `.inbox` above) keeps the name inside:

```tsx
{rows.map((row) => (
  <p key={row.id} className="row">
    <span>{row.name}</span> <em>{row.label}</em>
  </p>
))}
```

```css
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
```

## Details

- Write the anchor rules in a stylesheet (classes), not in `style={{ }}`: the types of React may not know
  `anchorName` / `positionAnchor` yet. A name which has to be dynamic: `style={{ ["anchorName" as string]: "--x" }}`.
- The label is `position: absolute` (or `fixed`), and the anchor has to be laid out before it: rendered
  earlier, or outside of the label's containing block.
- The label is not in the top layer: a parent with `overflow: hidden` cuts it. It has to escape that: make it
  a popover (`popover="manual"` + `ref.current.showPopover()`).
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
