---
name: popover-vanilla-modal-dialog
description: Modal dialog, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Modal dialog (plain HTML / JavaScript)

A window over the page which blocks it until answered or closed: backdrop, Esc, scrolling content, any buttons. Look: the dialog of the Google Cloud console.

Also called: modal, lightbox, overlay dialog, confirm dialog.

Live, with code: [basic](https://stopsopa.github.io/popover/demo/vanilla/modal.html?t=1), [backdrop](https://stopsopa.github.io/popover/demo/vanilla/modal.html?t=2), [scroll](https://stopsopa.github.io/popover/demo/vanilla/modal.html?t=4), [animation](https://stopsopa.github.io/popover/demo/vanilla/modal.html?t=5), [buttons](https://stopsopa.github.io/popover/demo/vanilla/modal.html?t=6), [events](https://stopsopa.github.io/popover/demo/vanilla/modal.html?t=8), [look](https://stopsopa.github.io/popover/demo/vanilla/modal.html?t=9), [stacked](https://stopsopa.github.io/popover/demo/vanilla/modal.html?t=10).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [modal.js](modal.js) (+ [modal.ts](modal.ts), [modal.d.ts](modal.d.ts)) | the `<popover-modal>` element. Load once per page. No stylesheet: the look is inside of the element |

`.js` and `.d.ts` are generated from the `.ts` (ES modules). No build step: use the `.js`. TypeScript + bundler: the `.ts` can be used in its place.

## Setup

```html
<script type="module" src="modal.js"></script>
<style>
  /* until modal.js is loaded: keep the content out of the page */
  popover-modal:not(:defined) {
    display: none;
  }
</style>

<button popovertarget="confirm">Delete</button>

<popover-modal id="confirm" header="Delete the file?" width="400px" animation="fade">
  <p>This can not be undone.</p>
  <button slot="footer" popovertarget="confirm" popovertargetaction="hide">Cancel</button>
  <button slot="footer" id="yes">Delete</button>
</popover-modal>

<script type="module">
  const modal = document.getElementById("confirm");

  document.getElementById("yes").addEventListener("click", async () => {
    await remove();
    modal.close();
  });
</script>
```

No stylesheet. The element is a `popover="manual"` (it sets that itself): a `popovertarget` button opens and
closes it with no JavaScript, and it is above everything with no `z-index`. Put it anywhere in the page.

## Attributes

| Attribute | Default | What |
| --- | --- | --- |
| `open` | closed | shown or not |
| `header="text"` | no header | title bar with the ×. Markup instead of text: `<span slot="header">` |
| `width="500px"` | `500px` | any css length (`90%`, `60rem`). Never wider than the window minus `--modal-margin` |
| `backdrop="false"` | on | off: no dimmed + blurred layer, the page behind stays usable |
| `light-dismiss` | off | a click on the backdrop closes the modal |
| `close-button="false"` | on | off: no × in the header |
| `animation="fade"` | `none` | entry and exit: `scale`, `fade`, `slide-up`, `slide-down`. Speed: `--modal-duration` |
| `buttons="left"` | `right` | footer: `left`, `center`, `between` (first element left, last right: group the rest) |

Flags (`backdrop`, `light-dismiss`, `close-button`): present or `"true"` = on, `"false"` = off.

Slots: `slot="header"`, `slot="footer"` (any buttons, text, links), everything else is the content. Content
taller than the window scrolls, header and footer stay. No header attribute / slot: no header bar; the same
for the footer.

## Open and close

- no JavaScript: `<button popovertarget="id">`, inside of the modal `popovertargetaction="hide"`
- the attribute: `modal.setAttribute("open", "")` / `removeAttribute("open")`; `<popover-modal open>` = open from
  the start. Presence counts (`open="false"` is open). It follows the state: removed when Esc closes the modal
- script: `modal.open = true`, `show()`, `close()`, `toggle()`

Esc (only the modal opened last), × and the backdrop (with `light-dismiss`) do not close directly, they ask:

```js
modal.addEventListener("close", (event) => {
  // event.detail.reason: "escape" | "close-button" | "backdrop"
  if (unsaved) event.preventDefault(); // stays open
});
modal.addEventListener("toggle", (event) => {}); // after any change: event.newState "open" | "closed"
```

`close()`, `open = false` and `popovertargetaction="hide"` do not ask.

## Details

- Keyboard, with the backdrop: focus moves in (`autofocus` on an element inside, otherwise the dialog), Tab
  stays inside, focus returns to where it was when it closes.
- Look: `--modal-background`, `--modal-color`, `--modal-title-color`, `--modal-font`, `--modal-title-font`,
  `--modal-border` (lines, none by default), `--modal-radius`, `--modal-shadow`, `--modal-padding`,
  `--modal-width`, `--modal-margin`, `--modal-backdrop`, `--modal-blur`, `--modal-duration` on the element or
  any parent, and `popover-modal::part(dialog | header | close | body | footer | backdrop)`. The css of the
  page does not reach the inside in any other way, and nothing of the modal leaks out.
- Buttons and content are your own markup, styled by your css. With gcp-css (https://github.com/stopsopa/gcp-css):
  `class="gcp-css"` on the modal, `class="secondary"` on a button for the text-only buttons of the Google Cloud console.
- A second modal over the first: a sibling element, not nested. Each one opened later is above, Esc closes the
  last. Popovers (dropdowns, tooltips) work inside.
- Not inside of a hidden (`display: none`) element: it would not be rendered.
- No dimming, usable page behind (a floating panel): `backdrop="false"`.
- The page behind is blocked for the pointer and Tab, but not inert for assistive technology: when that is
  required use `<dialog>.showModal()`.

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
