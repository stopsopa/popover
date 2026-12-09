---
name: popover
description: Use whenever an element has to appear next to, over or above other content - tooltip, popover, dropdown, (nested) menu, menu bar, burger menu, hover card, context menu, toast / notification, modal dialog, anything "floating". Builds it with the native Popover API and CSS anchor positioning (popover.css of this skill), declarative first, no positioning library, no z-index.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "2.0"
  website: https://github.com/stopsopa/popover
---

# popover

Live demos of everything below, plain HTML and React, with code: https://stopsopa.github.io/popover/
(start: [guide](https://stopsopa.github.io/popover/guide.html), positions: [grid](https://stopsopa.github.io/popover/demo/vanilla/positions.html?t=1)).

## Rules

1. **Declarative first.** Attributes (`popover`, `popovertarget`, `interestfor`) and CSS do most of the work.
   Add JavaScript only where a use case below says so.
2. **Position with [popover.css](popover.css)**: `data-popover` + a class ([positions]). Write raw anchor
   positioning ([raw-anchor]) only when no class fits.
3. No positioning libraries, no `z-index` (popovers are in the top layer), no manual coordinates.
4. Every popover has a unique `id`. Several invokers may point to one popover.
5. Changes to files of this skill: see [report-tweaks].

## Files

All next to this file. Copy into the project only what the use case needs, load each once.

| File                                                     | For                                                                                   |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| [popover.css](popover.css)                               | always: placement next to the anchor, flipping, hover delays                          |
| [popover.js](popover.js)                                 | invokers which are not `<button>` / `<a href>`: [popover-js]. Nothing to call         |
| [toast.js](toast.js) + [toast.css](toast.css)            | toasts: [toast]                                                                       |
| [ToasterContextProvider.tsx](ToasterContextProvider.tsx) | toasts in React (imports toast.js)                                                    |
| [modal.js](modal.js)                                     | modal dialog: [modal]. A `<popover-modal>` web component, no stylesheet               |
| [PopoverModal.tsx](PopoverModal.tsx)                     | modal in React: `<Modal>` (imports modal.js)                                          |
| [popover-react.d.ts](popover-react.d.ts)                 | React + TypeScript: types of `interestfor`, `popoverTarget` on any element. Copy only |

`.js` / `.d.ts` are generated from the `.ts` next to them (ES modules). No build step: copy `.js`.
TypeScript + bundler: copy `.ts`. Ask the user where the files should live when it is not obvious.

## Use cases

| I need                                                 | Read                                  | Files                  |
| ------------------------------------------------------ | ------------------------------------- | ---------------------- |
| panel / popover opened by a button                     | [base], [positions]                   | popover.css            |
| it must stay open until closed on purpose              | [types] (`manual`)                    | popover.css            |
| tooltip, hover card (hover / focus)                    | [hover], [types] (`hint`)             | popover.css, polyfill  |
| tooltip on a `<span>` / any element, also on Tab       | [popover-js] (`tabindex="0"`)         | + popover.js           |
| the invoker is a `<span>`, `<td>`, `<li>`, `<div>` ... | [popover-js]                          | + popover.js           |
| dropdown menu                                          | [base] with `bottom-left`, [menus]    | popover.css            |
| nested menu, menu bar, burger                          | [menus]                               | + popover.js, polyfill |
| one popover for many rows, context menu                | [js] (`{ source }`)                   | popover.css            |
| content loaded on open, refuse to open, react to state | [js] (events)                         | popover.css            |
| look: backdrop, open state, animation                  | [styling]                             | -                      |
| anchor is not the invoker, or no popover at all        | [raw-anchor]                          | popover.css or none    |
| toast / notification                                   | [toast]                               | toast.js, toast.css    |
| modal dialog, confirm, form in a window                | [modal]                               | modal.js               |
| panel which floats over a usable page                  | [modal] (`backdrop="false"`)          | modal.js               |
| page must be inert for assistive technology            | `<dialog>.showModal()`, not a popover | -                      |
| React                                                  | [react]                               |                        |

## [base] A popover opened by a button

```html
<link rel="stylesheet" href="popover.css" />

<button popovertarget="info">Toggle</button>
<div id="info" popover data-popover class="bottom-left">
  Content
  <button popovertarget="info" popovertargetaction="hide">Close</button>
</div>
```

- `popovertarget` works natively on `<button>` and `<input>` (other elements: [popover-js]).
  `popovertargetaction`: `toggle` (default), `show`, `hide`.
- `data-popover` turns on popover.css: the popover is placed next to the element which opened it. Without it
  the popover is a plain native one (centered), popover.css does not touch it.
- Native, nothing to write: click outside and Esc close it, it is above everything (top layer).

## [positions] Where it appears

A class on the `data-popover` element. No class = `top`.

| Group                 | Classes                                                                                                                                      |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| centered on a side    | `top` `bottom` `left` `right`                                                                                                                |
| side + aligned edge   | `top-left` `top-right` `bottom-left` `bottom-right` `left-top` `left-bottom` `right-top` `right-bottom`                                      |
| diagonal, corner only | `topleft` `topright` `bottomleft` `bottomright`                                                                                              |
| over the anchor       | `center`, `cover-top` `cover-bottom` `cover-left` `cover-right`, `cover-top-left` `cover-top-right` `cover-bottom-left` `cover-bottom-right` |

`bottom-left` = below, left edges aligned (dropdown). `right-top` = on the right, top edges aligned (submenu).

- Distance: `--popover-offset` (default `10px`) on the popover or any parent.
- No room on that side: it flips to the opposite one by itself.
- Unsure which class: pick from the description, or send the user to the grid (link at the top).

## [types] How it closes

| `popover=`       | Closes on click outside / Esc | Opening it closes other popovers                | Use for                       |
| ---------------- | ----------------------------- | ----------------------------------------------- | ----------------------------- |
| `auto` (default) | yes                           | other `auto` ones, except those it is nested in | panels, dropdowns, menus      |
| `manual`         | no: only invokers and script  | no                                              | must be dismissed on purpose  |
| `hint`           | yes                           | only other `hint` ones                          | tooltips over an open popover |

`popover="manual"` + a `popovertargetaction="hide"` button inside = closes only with that button.

## [hover] Show on hover and focus: `interestfor`

```html
<button interestfor="tip-b">B</button>
<button interestfor="tip-i">I</button>
<span id="tip-b" popover="hint" data-popover>Bold</span>
<span id="tip-i" popover="hint" data-popover>Italic</span>
```

- Native on `<button>` and `<a href>`; reacts to hover, keyboard focus and long press. Other elements: [popover-js].
- The popover stays open while the pointer is over it: content can be interactive.
- Combine with press on the same button: `popovertarget="x" popovertargetaction="show" interestfor="x"`
  (`show`, so a press after hover does not close it).
- Delays: popover.css gives 0.3s and no delay between neighbours once one is shown. To change, set both
  (the second one is for the polyfill): `interest-delay-start: 1s; --interest-delay-start: 1s;` (same for `-end`).

**Polyfill, always**: native only in Chrome / Edge 142+. Load https://github.com/mfreed7/interestfor on every
page which uses `interestfor`; where it is native it does nothing. Always the newest version, never a pinned copy:

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/interestfor/src/interestfor.min.js"
></script>
```

With a bundler: `npm install interestfor@latest`, then `import "interestfor";` once in the entry file.

## [popover-js] Invoker which is not a button: popover.js

Load once, nothing to call (event delegation, works for elements added later and in any framework):

```html
<script type="module" src="popover.js"></script>

<!-- press. tabindex="0": Enter / Space work too -->
<td popovertarget="cell" tabindex="0">a cell</td>
<div id="cell" popover data-popover class="right">details</div>

<!-- hover. Optional delays in ms: data-popover-hover="show:hide" (default 300:500) -->
<span popovertarget="card" data-popover-hover>hover me</span>
<div id="card" popover="manual" data-popover>
  stays open while the pointer is over it
</div>

<!-- tooltip: hover + keyboard focus. tabindex="0": Tab reaches the element -->
<span popovertarget="tip" data-popover-hover tabindex="0" aria-describedby="tip"
  >Draft</span
>
<span id="tip" popover="hint" data-popover class="bottom"
  >Not published yet</span
>
```

`data-popover-hover` reacts to mouse hover and to keyboard focus (`:focus-visible`, so not to a mouse click),
like `interestfor`. An element which is not focusable by itself needs `tabindex="0"` for the second one.

Prefer native `interestfor` on `<button>` / `<a href>`; use `data-popover-hover` for everything else.

## [menus] Dropdown, nested menu, menu bar, burger

The rule: an `auto` popover placed **inside** another popover (in the DOM) is its child. Opening it keeps the
parent open, closing the parent closes the whole branch. Popovers which are not nested close each other.

```html
<nav id="bar">
  <!-- down: press, hover or focus -->
  <button
    popovertarget="products"
    popovertargetaction="show"
    interestfor="products"
  >
    Products
  </button>
  <ul id="products" class="menu bottom-left" popover data-popover>
    <li><a href="/compute">Compute</a></li>
    <!-- sideways: the next level inside of its row, any depth. popover.js -->
    <li popovertarget="storage" data-popover-hover tabindex="0">
      Storage
      <ul id="storage" class="menu right-top" popover data-popover>
        <li><a href="/buckets">Buckets</a></li>
      </ul>
    </li>
  </ul>
</nav>
```

- Dropdown: only the first level ([base] with `bottom-left`). Burger: the same tree under one `☰` button.
- Opening to the left (last item of a bar): `bottom-right` + `left-top`. Levels also flip when there is no room.
- A click on a link closes the branch, the only script needed:
  `bar.addEventListener("click", (e) => e.target.closest("[popover] a") && e.target.closest("nav > [popover]").hidePopover())`
- Style rows with `:not([popover])` (see the warning in [styling]). Arrow of a row with a submenu:
  `li[popovertarget]::after { content: "›" }`. State of the invoker: `button:has(+ :popover-open)`.

## [js] When attributes are not enough

```js
popover.showPopover({ source: anchor }); // also togglePopover({ source }), hidePopover()
```

`source` is the element popover.css positions against. Use it for one popover shared by many rows, a context
menu (`contextmenu` handler), or opening from your own logic.

```js
popover.addEventListener("beforetoggle", (e) => {
  if (e.newState === "open" && !allowed) e.preventDefault(); // refuse to open
  if (e.newState === "open") load(popover); // content loaded when it opens
});
popover.addEventListener("toggle", (e) => {}); // after: e.newState "open" | "closed"
popover.addEventListener("interest", (e) => {}); // interestfor: e.source = the invoker. Also "loseinterest"
popover.matches(":popover-open"); // is it open
```

## [styling] Look and animation

```css
#p:popover-open {
  display: flex;
} /* layout only while open */
#p::backdrop {
  background: rgb(0 0 0 / 0.4);
} /* dim the page behind */
button:has(+ #p:popover-open) {
  background: gold;
} /* state seen from outside */

/* animated entry and exit */
#p {
  opacity: 0;
  transition:
    opacity 0.3s,
    display 0.3s allow-discrete,
    overlay 0.3s allow-discrete;
}
#p:popover-open {
  opacity: 1;
}
@starting-style {
  #p:popover-open {
    opacity: 0;
  }
}
```

A popover has no look of its own (white box, black border). For the usual dark tooltip write your own class, or,
when the project uses gcp-css (https://github.com/stopsopa/gcp-css), add its `gcp-tooltip` next to the position
class: `class="bottom gcp-tooltip"`.

**Never set `display` on a closed popover.** A rule like `#p { display: flex }` or `.menu > * { display: block }`
(it also matches a nested popover) overrides the `display: none` of the closed state: it is always visible.
Put it under `:popover-open`, or exclude popovers: `.menu > :not([popover])`.

## [raw-anchor] Anchor positioning by hand

Only when the classes of popover.css are not enough.

```css
/* anchor is another element than the invoker: name it, popover.css classes still work */
#field {
  anchor-name: --field;
}
#p {
  position-anchor: --field;
}

/* no popover.css at all */
#p {
  position-anchor: auto; /* the invoker. Required since Chrome 151 */
  inset: auto;
  margin: 0; /* [popover] is centered by default */
  top: calc(anchor(bottom) + 6px);
  left: anchor(left);
  position-try-fallbacks: flip-block, flip-inline;
}

/* the same anchor name repeated in a list: keep each name inside of its row */
.row {
  anchor-scope: --row;
}
```

Anchor positioning also works without any popover (`position: absolute` + `position-anchor`), e.g. a badge
which follows an element.

## [toast] Toasts

```html
<link rel="stylesheet" href="toast.css" />
<script type="module">
  import { show, dismiss, clear, getToasts, defaults } from "./toast.js";

  show({ message: "Saved", intent: "success" }); // message: text, never HTML
  show({ html: "<b>Upload</b> failed", intent: "danger" }); // html: never with input of the user
  show({ message: domNode }); // any node: your own buttons keep their listeners
  show({ message: "Deleted", action: { text: "Undo", onClick: undo } });

  const toast = show({ message: "Uploading...", timeout: 0 }); // 0: until dismissed
  toast.update({ message: "Done", intent: "success", timeout: 3000 }); // in place. Same: show({ key })
  toast.dismiss();
</script>
```

Options: `message`, `html`, `intent` (`none` `primary` `success` `warning` `danger`), `icon`, `action`
(`{ text, onClick, dismiss }`, one or an array), `timeout` (ms, default 5000), `position` (`top-left` `top`
`top-right` default, `bottom-left` `bottom` `bottom-right`), `theme` (`light` default, `dark`, `auto`, `tinted`,
`accent`, `brand`, or yours: `.toast[data-theme="mine"] { --toast-background: ... }`), `colors`
(`{ background, color, border, action, ... }` over the theme), `closeButton`, `pauseOnHover`, `onDismiss`,
`key`, `className`.

Every option can be set at 3 levels, the first which gives it wins: `show()` > the toaster
(`<popover-toaster default position="bottom-left" timeout="8000" theme="dark" max-toasts="3">` or its
`.defaults`, in React the props of the provider) > `defaults` of toast.js (all toasters).
More toasters: more elements, call their own `.show()`.

React: once around the app, then the hook anywhere. `message` can be any React node.

```tsx
import "./toast.css";
import {
  ToasterContextProvider,
  useToaster,
} from "./ToasterContextProvider.tsx";

<ToasterContextProvider position="top-right" timeout={5000} theme="light">
  <App />
</ToasterContextProvider>;

const { show, dismiss, clear, getToasts } = useToaster();
```

## [modal] Modal dialog

One web component, `<popover-modal>` ([modal.js](modal.js)), and its React wrapper `<Modal>`
([PopoverModal.tsx](PopoverModal.tsx), imports modal.js). Same features, same names: an attribute is a prop.
No stylesheet: the look (dialog of the Google Cloud console) is in the shadow DOM, nothing leaks in or out.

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
```

```tsx
import { Modal } from "./PopoverModal.tsx"; // + modal.js next to it

const [open, setOpen] = useState(false);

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
      <button onClick={remove}>Delete</button>
    </>
  }
>
  <p>This can not be undone.</p>
</Modal>;
```

| Attribute (html)                  | Prop (React)          | Default   | What                                                                                 |
| --------------------------------- | --------------------- | --------- | ------------------------------------------------------------------------------------ |
| `open`                            | `open`                | closed    | shown or not                                                                         |
| `header="text"` / `slot="header"` | `header` (any node)   | no header | title bar with the ×                                                                 |
| `slot="footer"`                   | `footer` (any node)   | no footer | any buttons, text, links                                                             |
| other children                    | `children`            |           | the content: scrolls when taller than the window, header and footer stay             |
| `width="500px"`                   | `width` (number = px) | `500px`   | any css length (`90%`, `60rem`). Never wider than the window minus `--modal-margin`  |
| `backdrop="false"`                | `backdrop={false}`    | on        | off: no dimmed + blurred layer, the page behind stays usable                         |
| `light-dismiss`                   | `lightDismiss`        | off       | a click on the backdrop closes the modal                                             |
| `close-button="false"`            | `closeButton={false}` | on        | off: no × in the header                                                              |
| `animation="fade"`                | `animation`           | `none`    | entry and exit: `scale`, `fade`, `slide-up`, `slide-down`. Speed: `--modal-duration` |
| `buttons="left"`                  | `buttons`             | `right`   | footer: `left`, `center`, `between` (first element left, last right: group the rest) |
| event `close`                     | `onClose(reason)`     |           | asked to close: `escape`, `close-button`, `backdrop`                                 |
| event `toggle`                    | `onToggle(open)`      |           | after it opened / closed, whatever did it                                            |

Html flags (`backdrop`, `light-dismiss`, `close-button`): present or `"true"` = on, `"false"` = off.

**Open and close, html.** The element is a `popover="manual"` (set by itself), any of these works:

- no JavaScript: `<button popovertarget="id">`, inside of the modal `popovertargetaction="hide"`
- the attribute: `modal.setAttribute("open", "")` / `removeAttribute("open")`; in the markup `<popover-modal open>`
  = open from the start. Presence counts (`open="false"` is open). It follows the state: removed when Esc closes
- script: `modal.open = true`, `show()`, `close()`, `toggle()`, also `showPopover()` / `hidePopover()`

**Asking before closing.** Esc (only the modal opened last), × and the backdrop do not close directly:

```js
modal.addEventListener("close", (event) => {
  // event.detail.reason: "escape" | "close-button" | "backdrop"
  if (unsaved) event.preventDefault(); // stays open
});
modal.addEventListener("toggle", (event) => {}); // event.newState: "open" | "closed"
```

`close()`, `open = false` and `popovertargetaction="hide"` do not ask.

**React.**

- With `open` the modal is controlled: it closes only when `open` becomes false. `onClose` is the question,
  not setting the state is the refusal. `reason` can also be `"invoker"`: something closed it without asking
  (`hidePopover()`, a `popoverTargetAction="hide"` button), follow with `setOpen(false)`.
- Without `open` it keeps its own state: `<Modal id="x">` + `<button popoverTarget="x">`, or
  `<Modal ref={modal}>` + `modal.current.show()`.
- It stays mounted while closed (hidden by the browser): that is what lets the exit animate, and the state of
  the content survives. Do not render it conditionally (`{open && <Modal>}` = no exit animation). Fresh content
  on every opening: change a `key` on the content.
- No portal: it is in the top layer, put it anywhere. `id`, `className`, `style`, `data-*` go to the element.
- TypeScript: the file declares the `<popover-modal>` tag for JSX, the element can be used directly too.

**Details.**

- Position: centered horizontally; vertically its center is at 1/3 of the window height, not 1/2. Taller: it
  moves up to `--modal-margin` from the top and grows down to the bottom margin, never past the window, only
  the content scrolls (vertically).
- Keyboard, with the backdrop: focus moves in (`autofocus` on an element inside, otherwise the dialog), Tab
  stays inside, focus returns to where it was when it closes.
- Look: `--modal-background`, `--modal-color`, `--modal-title-color`, `--modal-font`, `--modal-title-font`,
  `--modal-border` (lines, none by default), `--modal-radius`, `--modal-shadow`, `--modal-padding`,
  `--modal-width`, `--modal-margin`, `--modal-backdrop`, `--modal-blur`, `--modal-duration` on the element or
  any parent, and `popover-modal::part(dialog | header | close | body | footer | backdrop)`.
- Buttons and content are the project's own markup, styled by its css. With gcp-css: `class="gcp-css"` on the
  modal, `class="secondary"` on a button for the text-only buttons of the Google Cloud console.
- A second modal over the first: a sibling element, not nested. Popovers ([base], [hover]) work inside.
- Not inside of a hidden (`display: none`) element: it would not be rendered.
- The page behind is blocked for the pointer and Tab, but not inert for assistive technology: when that is
  required use `<dialog>.showModal()`.

## [react]

Same markup, same files: `import "./popover.css"; import "./popover.js";` once in the entry file.

- `popover="auto"` (write the value), `popoverTarget`, `popoverTargetAction`, lowercase `interestfor`.
- TypeScript: copy [popover-react.d.ts](popover-react.d.ts) (types for the attributes on any element).
- `interestfor` polyfill: `import "interestfor";` ([hover]).
- Events: `onBeforeToggle`, `onToggle`. Methods through a ref: `ref.current.showPopover({ source })`.
- Other frameworks: the same html, load the files the way the framework loads css / modules.
- `popover.css` is a universal file, downloaded from https://github.com/stopsopa/popover
  (`popover/skills/popover/popover.css`). Other skills, also of other repositories, carry a copy of it: it is
  the same file, so when the project already has it (or two skills bring it) keep and load one copy.

## [report-tweaks] Changes to the files of this skill

The files in the table above belong to the skill, projects hold copies. When a project needs a change in one
of them (a bug, a missing position, a new option), do not let it live only in the local copy. Tell the operator,
clearly and at once:

- which file and what exactly to change (a diff or the new code),
- why: the use case and how to reproduce the problem,
- where: https://github.com/stopsopa/popover, `popover/skills/popover/`. Edit the `.ts`, never the generated `.js` / `.d.ts`
  (`npm run transpile` in `popover/` regenerates them).

Patching the local copy to unblock the work is fine, as long as it is announced this way.
