---
name: popover-vanilla-toast
description: Toast, plain HTML / JavaScript. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Toast (plain HTML / JavaScript)

A short message about the result of an action, in a corner of the window, which closes by itself. Look: the snackbar of the Google Cloud console.

Also called: snackbar, notification, flash message, growl, notice.

Live, with code: [show()](https://stopsopa.github.io/popover/demo/vanilla/toast.html?t=1), [content and actions](https://stopsopa.github.io/popover/demo/vanilla/toast.html?t=2), [update, dismiss](https://stopsopa.github.io/popover/demo/vanilla/toast.html?t=3), [placement](https://stopsopa.github.io/popover/demo/vanilla/toast.html?t=4), [themes](https://stopsopa.github.io/popover/demo/vanilla/toast.html?t=5), [defaults](https://stopsopa.github.io/popover/demo/vanilla/toast.html?t=6).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [toast.js](toast.js) (+ [toast.ts](toast.ts), [toast.d.ts](toast.d.ts)) | the toasts: `show()`, `dismiss()`, `clear()`, `getToasts()`, `defaults`, the `<popover-toaster>` element |
| [toast.css](toast.css) | look of the toasts. Load once per page |

`.js` and `.d.ts` are generated from the `.ts` (ES modules). No build step: use the `.js`. TypeScript + bundler: the `.ts` can be used in its place.

## Setup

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
  await toast.dismiss(); // animated, resolved when it is gone

  dismiss("key"); // by key or instance
  clear(); // all
  getToasts(); // on the screen, the oldest first
</script>
```

Nothing to put into the markup: the first `show()` creates a `<popover-toaster>` element. It is in the top
layer: above everything, `<dialog>` and other popovers included, no `z-index`.

## Options of `show()`

| Option | Default | What |
| --- | --- | --- |
| `message` | | text (inserted as text: safe for input of the user) or any DOM node (its buttons and listeners keep working) |
| `html` | | markup, inserted as HTML: never with text coming from the user |
| `intent` | `none` | `none` `primary` `success` `warning` `danger`: the icon and its color |
| `icon` | `true` | `true`: the icon of the intent, `false`: none, a string (SVG / HTML) or a node: your own |
| `action` | | `{ text, onClick, dismiss }`, one or an array: text buttons on the right (Undo, View). `dismiss: false` keeps the toast after the click |
| `timeout` | `5000` | ms. `0`: until dismissed |
| `position` | `top-right` | `top-left` `top` `top-right` `bottom-left` `bottom` `bottom-right`. One stack per position |
| `theme` | `light` | `light` `dark` `auto` (as the system) `tinted` `accent` `brand`, or yours: `.toast[data-theme="mine"] { --toast-background: ... }` |
| `colors` | | single colors over the theme: `{ background, color, border, action, hover, primary, success, warning, danger, accent }` |
| `closeButton` | `true` | the × |
| `pauseOnHover` | `true` | the countdown waits while the mouse is over the toast |
| `onDismiss(expired)` | | when it starts to go away. `expired`: it was the timeout |
| `key` | | `show()` with the key of a toast on the screen updates it in place |
| `className` | | extra class of the toast |

`show()` returns an instance: `{ key, element, options, update(options), dismiss() }`.

## Defaults: three levels

The first which gives an option wins: `show()` > the toaster > `defaults` of toast.js.

```html
<!-- a toaster with its own defaults. Attributes: position, timeout, intent, theme, max-toasts -->
<popover-toaster id="alerts" position="bottom-left" timeout="8000" theme="dark" max-toasts="3"></popover-toaster>

<script type="module">
  import { defaults, show } from "./toast.js";

  defaults.timeout = 6000; // every toaster of the page

  const alerts = document.getElementById("alerts");
  alerts.defaults = { closeButton: false }; // any option, wins over the attributes
  alerts.show({ message: "Disk almost full", intent: "warning" }); // also dismiss(), clear(), getToasts()

  show({ message: "Hello" }); // the functions of the module use <popover-toaster default>, or one they create
</script>
```

- `max-toasts` / `maxToasts`: the oldest toasts are dismissed when there are more. `0`: no limit.
- `<popover-toaster default ...>` in the markup: the attributes of the toaster the module functions use.
- Keep a toaster out of hidden (`display: none`) parts of the page: its toasts would not be rendered.
- Sizes and spacing: custom properties on `popover-toaster` (`--toast-edge`, `--toast-gap`, `--toast-min-width`,
  `--toast-max-width`, `--toast-radius`, `--toast-font`, `--toast-duration`).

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
