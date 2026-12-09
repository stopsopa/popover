---
name: popover-react-toast
description: Toast, React. Only when the user names this skill.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.0"
  website: https://github.com/stopsopa/popover
---

# Toast (React)

A short message about the result of an action, in a corner of the window, which closes by itself. Look: the snackbar of the Google Cloud console.

Also called: snackbar, notification, flash message, growl, notice.

Live, with code: [show()](https://stopsopa.github.io/popover/demo/react/toast.html?t=1), [content and actions](https://stopsopa.github.io/popover/demo/react/toast.html?t=2), [update, dismiss](https://stopsopa.github.io/popover/demo/react/toast.html?t=3), [placement](https://stopsopa.github.io/popover/demo/react/toast.html?t=4), [themes](https://stopsopa.github.io/popover/demo/react/toast.html?t=5), [defaults](https://stopsopa.github.io/popover/demo/react/toast.html?t=6).

## Files

All next to this file. Copy them into the project (ask where when it is not obvious), adjust the paths below.

| File | Role |
| --- | --- |
| [toast.js](toast.js) (+ [toast.ts](toast.ts), [toast.d.ts](toast.d.ts)) | used by the provider, keep it next to it. Do not call it directly |
| [toast.css](toast.css) | look of the toasts. Import once, in the entry file |
| [ToasterContextProvider.tsx](ToasterContextProvider.tsx) | `<ToasterContextProvider>` and `useToaster()` |

`.js` and `.d.ts` are generated from the `.ts` (ES modules). No build step: use the `.js`. TypeScript + bundler: the `.ts` can be used in its place.

## Setup

```tsx
// entry file (main.tsx): once, around the whole application
import "./toast.css";
import { ToasterContextProvider } from "./ToasterContextProvider.tsx"; // toast.js next to it

createRoot(document.getElementById("root")!).render(
  <ToasterContextProvider position="top-right" timeout={5000} theme="light">
    <App />
  </ToasterContextProvider>,
);
```

```tsx
// any component inside of it
import { useToaster } from "./ToasterContextProvider.tsx";

export default function Save() {
  const { show, dismiss, clear, getToasts } = useToaster();

  return <button onClick={() => show({ message: "Saved", intent: "success" })}>Save</button>;
}
```

```tsx
show({ message: "Saved" }); // text
show({
  message: (
    <>
      Deleted <b>3</b> files <button onClick={undo}>Undo</button>
    </>
  ),
  timeout: 10000,
}); // any React node: it has the context of the application (router, store), its handlers work
show({ message: "Deleted", action: { text: "Undo", onClick: undo } });

const toast = show({ message: "Uploading...", timeout: 0 }); // 0: until dismissed
toast.update({ message: <Progress value={50} /> }); // in place. Same: show({ key })
await toast.dismiss(); // animated, resolved when it is gone

dismiss("key"); // by key or instance
clear(); // all
getToasts(); // on the screen, the oldest first
```

The toasts are in the top layer: above everything, `<dialog>` and popovers included, no portal of your own,
no `z-index`.

## Options of `show()`

| Option | Default | What |
| --- | --- | --- |
| `message` | | text or any React node (rendered with a portal into the toast: context and handlers work) |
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

The first which gives an option wins: `show()` > the props of the provider > `defaults`.

- Props of `<ToasterContextProvider>`: any option of the table (except `message`, `html`, `key`, `action`,
  `onDismiss`) + `maxToasts` (the oldest toasts are dismissed when there are more, `0`: no limit).
- Providers can be nested, each one has its own toaster: `useToaster()` gives the closest. Use it for a part
  of the application with other defaults (`<ToasterContextProvider position="bottom-left" maxToasts={3}>`).
- All toasters of the application: `import { defaults } from "./toast.js"; defaults.timeout = 6000;`
- `useToaster()` outside of a provider throws.
- Sizes and spacing: custom properties on `popover-toaster` in your css (`--toast-edge`, `--toast-gap`,
  `--toast-min-width`, `--toast-max-width`, `--toast-radius`, `--toast-font`, `--toast-duration`).
- Types: `ReactToastOptions`, `ReactToastInstance`, `Intent`, `Position`, `ToastAction` are exported by
  `ToasterContextProvider.tsx`.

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
