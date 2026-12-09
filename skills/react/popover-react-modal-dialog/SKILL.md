---
name: popover-react-modal-dialog
description: Modal dialog, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Modal dialog (React)

A window over the page which blocks it until answered or closed: backdrop, Esc, scrolling content, any buttons. Look: the dialog of the Google Cloud console.

Also called: modal, lightbox, overlay dialog, confirm dialog.

Live, with code: [basic](https://stopsopa.github.io/popover/demo/react/modal.html?t=1), [backdrop](https://stopsopa.github.io/popover/demo/react/modal.html?t=2), [scroll](https://stopsopa.github.io/popover/demo/react/modal.html?t=4), [animation](https://stopsopa.github.io/popover/demo/react/modal.html?t=5), [buttons](https://stopsopa.github.io/popover/demo/react/modal.html?t=6), [events](https://stopsopa.github.io/popover/demo/react/modal.html?t=8), [look](https://stopsopa.github.io/popover/demo/react/modal.html?t=9), [stacked](https://stopsopa.github.io/popover/demo/react/modal.html?t=10).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [modal.js](modal.js) (+ [modal.ts](modal.ts), [modal.d.ts](modal.d.ts)) | used by `PopoverModal.tsx`, keep it next to it. Do not use it directly |
| [PopoverModal.tsx](PopoverModal.tsx) | the `<Modal>` component. No stylesheet: the look is inside of the component |

`.js` and `.d.ts` are generated from the `.ts` (ES modules). No build step: use the `.js`. TypeScript + bundler: the `.ts` can be used in its place.

## Setup

```tsx
import { useState } from "react";

import { Modal } from "./PopoverModal.tsx"; // modal.js next to it. No stylesheet

export default function DeleteFile({ remove }: { remove: () => Promise<void> }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Delete</button>

      <Modal
        open={open}
        onClose={() => setOpen(false)} // Esc, ×, backdrop asked to close
        header="Delete the file?"
        width="400px"
        animation="fade"
        footer={
          <>
            <button onClick={() => setOpen(false)}>Cancel</button>
            <button
              onClick={async () => {
                await remove();
                setOpen(false);
              }}
            >
              Delete
            </button>
          </>
        }
      >
        <p>This can not be undone.</p>
      </Modal>
    </>
  );
}
```

No portal: it is rendered in the top layer, above everything with no `z-index`. Put it anywhere in the tree.

## Props

| Prop | Default | What |
| --- | --- | --- |
| `open` | | shown or not. Given: controlled. Not given: the modal keeps its own state |
| `onClose(reason)` | | asked to close: `"escape"`, `"close-button"`, `"backdrop"`, or `"invoker"` (already closed without asking) |
| `onToggle(open)` | | after it opened / closed, whatever did it |
| `header` | no header | title bar with the ×: text or any node |
| `footer` | no footer | any node: buttons, text, links |
| `children` | | the content: scrolls when taller than the window, header and footer stay |
| `width` | `500px` | any css length (`"90%"`, `"60rem"`), a number is px. Never wider than the window minus `--modal-margin` |
| `backdrop` | `true` | `false`: no dimmed + blurred layer, the page behind stays usable |
| `lightDismiss` | `false` | a click on the backdrop asks to close |
| `closeButton` | `true` | `false`: no × in the header |
| `animation` | `"none"` | entry and exit: `"scale"`, `"fade"`, `"slide-up"`, `"slide-down"`. Speed: `--modal-duration` |
| `buttons` | `"right"` | footer: `"left"`, `"center"`, `"between"` (first element left, last right: group the rest) |
| `ref` | | the element: `ref.current.show()`, `close()`, `toggle()`, `open` |
| `id`, `className`, `style`, `data-*` | | go to the element |

## Open and close

- Controlled (`open` given): the modal closes only when `open` becomes false. `onClose` is the question, not
  setting the state is the refusal:

  ```tsx
  onClose={(reason) => {
    if (!unsaved || confirm("Discard the changes?")) setOpen(false);
  }}
  ```

  `reason === "invoker"`: something closed it without asking (`hidePopover()`, a `popoverTargetAction="hide"`
  button), follow with `setOpen(false)`. Setting `open` to false yourself does not call `onClose`.
- Uncontrolled (no `open`): `<Modal id="x">` + `<button popoverTarget="x">` (inside: `popoverTargetAction="hide"`),
  or `<Modal ref={modal}>` + `modal.current.show()`.
- Esc closes only the modal opened last.

## Details

- It stays mounted while closed (hidden by the browser): that is what lets the exit animate, and the state of
  the content survives. Do not render it conditionally (`{open && <Modal>}` = no exit animation). Fresh content
  on every opening: change a `key` on the content.
- Keyboard, with the backdrop: focus moves in (`autoFocus` on an element inside, otherwise the dialog), Tab
  stays inside, focus returns to where it was when it closes.
- Look: `--modal-background`, `--modal-color`, `--modal-title-color`, `--modal-font`, `--modal-title-font`,
  `--modal-border` (lines, none by default), `--modal-radius`, `--modal-shadow`, `--modal-padding`,
  `--modal-width`, `--modal-margin`, `--modal-backdrop`, `--modal-blur`, `--modal-duration` on the element or
  any parent, and `popover-modal::part(dialog | header | close | body | footer | backdrop)`. The css of the
  page does not reach the inside in any other way, and nothing of the modal leaks out.
  One modal: `className` + `.mine::part(header) { ... }`, or
  `style={{ "--modal-radius": "16px" } as React.CSSProperties}`.
- Buttons and content are your own markup, styled by your css. With gcp-css (https://github.com/stopsopa/gcp-css):
  `className="gcp-css"` on the modal, `className="secondary"` on a button for the text-only buttons of the Google Cloud console.
- A second modal over the first: render it as a sibling, not inside. Each one opened later is above. Popovers
  (dropdowns, tooltips) work inside.
- Not inside of a hidden (`display: none`) element: it would not be rendered.
- Types: `ModalProps`, `ModalAnimation`, `ModalButtons`, `ModalCloseReason`, `ModalElement` are exported by
  `PopoverModal.tsx`. It also declares the `<popover-modal>` tag for JSX.
- The page behind is blocked for the pointer and Tab, but not inert for assistive technology: when that is
  required use `<dialog>` with `showModal()`.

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
