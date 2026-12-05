---
name: popover-api
description: Use this skill every time one desire to place one element (tooltip, menu, popover, modal etc) in relation to some other element on the page. Always use the modern native browser popover api, not css positioning hacks.
license: GPL-2.0-only
metadata:
  author: stopsopa
  version: "1.2"
  website: https://github.com/stopsopa/popover
---

<files>

All files of this skill are next to this SKILL.md (flat, no subdirectories):

| File                                                                                           | What it is                                                                                                | Needed            |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------- |
| [popover.css](popover.css)                                                                     | core-css: positioning classes activated by `data-popover` (see below)                                     | always            |
| [popover.js](popover.js) ([popover.ts](popover.ts), [popover.d.ts](popover.d.ts))              | optional: `popovertarget` on any element (not only buttons) and `data-popover-hover`, see <popover-js>    | only when needed  |
| [toast.js](toast.js) ([toast.ts](toast.ts), [toast.d.ts](toast.d.ts)) + [toast.css](toast.css) | optional: toasts (Google Cloud console look), `<popover-toaster>` + `show()` / `dismiss()`, see <toast>   | only for toasts   |
| [ToasterContextProvider.tsx](ToasterContextProvider.tsx)                                       | React binding of toast.js: provider + `useToaster()`, see <toast>                                         | React toasts only |
| [popover-react.d.ts](popover-react.d.ts)                                                       | React + TypeScript: types of `interestfor` and `popoverTarget` on any element. Copy it, nothing to import | React + TS only   |

`*.js` and `*.d.ts` are GENERATED from the `*.ts` files next to them - never edit them (except
`popover-react.d.ts`, written by hand). All files are ES modules.
Copy the `.js` (+ `.d.ts` for types) into a project without a build step, or the `.ts` into a TypeScript project with a bundler.

</files>

<core-css>
Css style file [popover.css](popover.css) is the main source of truth for css style this entire document will be based around.

If it will be updated in comparison to our local copy then our local copy have to be updated.

When asked for the first time to use popover api, start first from copying file [popover.css](popover.css) somewhere into the project.

It is reasonable to consult with the user where exactly that file should be copied to the project and in what way it should be loaded if it is not clear.

But fundamentally it is just simple flat css file so if there are places in the framework to load it then just follow reasonable standards.
Just try to avoid loading it twice due to ergonomic reasons.

</core-css>

<basic-structure>

# when popover should show on anchor click

<anchor-toggle-with-close-button>

<h2>Use popovertarget attribute to show popover on anchor click</h2>

when using our core-css to position popover then basic structure is:

```html
<button popovertarget="mypopover2">Toggle the popover</button>
<div id="mypopover2" popover data-popover>
  Popover content
  <button popovertarget="mypopover2" popovertargetaction="hide">Close</button>
</div>
```

In above example we have button wich serves as anchor. Button once clicked will show popover (the element with [popover] attribute) and when clicked again will hide popover.

But also clicking inside popover will NOT hide it, except the button "Close" - that will close it.

Also clicking beyound popover will hide the popover.

When you follow the strucuture of this example it is not doing anything more than standard popover api functionality.
And feel free to apply any modification as suitable for user use case.

NOTE; defining "close" button here is optional, all will be 100% functional without it too.

So the html formation is default layout.

The main enabler here is attribute 'data-popover', this is the attribute activating styles from [popover.css](popover.css) which mainly takes care of positioning popover in relation to anchor element.

You can not add attribute [data-popover] but then you will lose our custom styles and popover will behave like regular native element.  
When attribute [data-popover] then you are doing standard raw popover api and probably this skill have nothing to offer. Just do what you need with standard popover api implementation.

But the point is that attribute [data-popover] serves as explicit separation of cases where we are handling popover api using style provided with this skill or handling it manually. So when [data-popover] is not specified our css will not interfeer with your manual popover api implementation.

So generally feel free to use [data-popover] to stick to our styles or avoid it when you prefer using raw native popover api.

Examples presented in this document can be controlled by any other javascript and html apis which normally could be used with regular native popover api.

</anchor-toggle-with-close-button>

<close-only-with-button>

<h2>Use popovertargetattribute with popover="manual" to close popover only on button click</h2>

```html
<button popovertarget="mypopover3">Toggle the popover</button>
<div id="mypopover3" popover="manual" data-popover>
  our popover content
  <button popovertarget="mypopover3" popovertargetaction="hide">Close</button>
</div>
```

here we will close only on "Close" button.

The main change is popover="manual" - when popover is in manual mode we can close it only via js or by clicking element with popovertargetaction="hide"

</close-only-with-button>

<id-always-unique>

<h2>Use id attribute to identify popover</h2>

In all examples keep id always unique for givin formation of divs meant to implement single popover.
But also make popovertarget to always point to that particular id to keep these dom elements to work together.

NOTE: It is possible though in standard popover api to have multiple anchors pointing to the same popover. If needed then that is naturally allowed.

```html
<button popovertarget="mypopover4">Toggle the popover</button>
<div id="mypopover4" popover data-popover>
  Popover content
  <button popovertarget="mypopover4" popovertargetaction="hide">Close</button>
</div>
```

</id-always-unique>

<popover-on-mouse-hover>

<h2>Use interestfor attribute to show popover on mouse hover</h2>

```html
<div class="container one">
  <button class="toolbar-button" interestfor="popover-b"><b>B</b></button>
  <button class="toolbar-button" interestfor="popover-i"><i>I</i></button>
  <button class="toolbar-button" interestfor="popover-u"><u>U</u></button>
</div>

<div class="container two">
  <button class="toolbar-button" interestfor="popover-b"><b>B</b></button>
  <button class="toolbar-button" interestfor="popover-i"><i>I</i></button>
  <button class="toolbar-button" interestfor="popover-u"><u>U</u></button>
</div>

<span popover="" id="popover-b" data-popover class="bottom">Bold</span>
<span popover="" id="popover-i" data-popover>Italic</span>
<span popover="" id="popover-u" data-popover>Underline</span>
```

Above there are two sets of containers -> class="container". (with separate classes 'one' and 'two')

Each container have 3 buttons.

Each button have 'interestfor' attribute pointing to id in 3 popovers.

Pay attention that we have 2 containers each with 3 buttons and only 3 popovers. This actually demonstrate that this is relation:
multiple elements hovered can trigger showing the same popover - and this is fine and allowed.

And most importantly: attribute 'interestfor' instead of 'popovertarget' that will change how popover is showing.

Using 'interestfor' will show popover on just mouse hover.
Instead of when using 'popovertarget' which will show popover on click.

<interestfor-polyfill>

`interestfor` is native only in Chrome / Edge 142+. ALWAYS add the polyfill
(https://github.com/mfreed7/interestfor) to a page / application which uses `interestfor`: where the
feature is native the polyfill does nothing, elsewhere it makes it work. Do not copy it into the skill or
pin an old copy: use the newest version, one of:

- no build step (plain html), once per page:

  ```html
  <!-- no version in the url = always the newest one -->
  <script
    type="module"
    src="https://cdn.jsdelivr.net/npm/interestfor/src/interestfor.min.js"
  ></script>
  ```

  A local copy instead of the cdn (run the same command again to update it):
  `curl -fsSLo interestfor.min.js https://cdn.jsdelivr.net/npm/interestfor/src/interestfor.min.js`

- with a bundler (Vite, React ...), once in the entry file (`main.tsx`):

  ```sh
  npm install interestfor@latest   # also the command to update it
  ```

  ```js
  import "interestfor";
  ```

Delays: the polyfill reads the custom properties `--interest-delay-start` / `--interest-delay-end`
instead of `interest-delay-start` / `interest-delay-end`. Set both:

```css
.toolbar-button {
  interest-delay-start: 1s;
  --interest-delay-start: 1s;
}
```

</interestfor-polyfill>

</popover-on-mouse-hover>

</basic-structure>

<position>

For deciding where exactly popover should appear in relation to anchor element we will use our core-css file.

As mentioned before our core-css file requires is to add [data-popover] attribute to the [popover] element.

from that point controlling position of popover in relation to anchor element is done via adding css class to element with [data-popover] attribute.

Here are classes which are available:

- class **top**: Positioned above the anchor, horizontally centered. (this is default style used even when no class is added to 'data-popover' element)
- class **bottom**: Positioned below the anchor, horizontally centered. (this is default style used even when no class is added to 'data-popover' element)
- class **left**: Positioned to the left of the anchor, vertically centered. (this is default style used even when no class is added to 'data-popover' element)
- class **right**: Positioned to the right of the anchor, vertically centered. (this is default style used even when no class is added to 'data-popover' element)

- class **top-left**: Positioned above the anchor, its left edge aligned with the anchor's left edge.
- class **top-right**: Positioned above the anchor, its right edge aligned with the anchor's right edge.
- class **bottom-left**: Positioned below the anchor, its left edge aligned with the anchor's left edge.
- class **bottom-right**: Positioned below the anchor, its right edge aligned with the anchor's right edge.

- class **center**: Positioned directly over the anchor, centered both horizontally and vertically.

- class **topleft**: bottom right corner of the poppover touches top left corner of the anchor
- class **topright**: bottom left corner of the poppover touches top right corner of the anchor
- class **bottomleft**: top right corner of the popover touches bottom left corner of the anchor
- class **bottomright**: top left corner of the popover touches bottom right corner of the anchor

- class **left-top**: Positioned to the left of the anchor, its top edge aligned with the anchor's top edge.
- class **left-bottom**: Positioned to the left of the anchor, its bottom edge aligned with the anchor's bottom edge.
- class **right-top**: Positioned to the right of the anchor, its top edge aligned with the anchor's top edge.
- class **right-bottom**: Positioned to the right of the anchor, its bottom edge aligned with the anchor's bottom edge.

Classes placing the popover OVER the anchor (inside of its box), aligned to its edges:

- class **cover-top**, **cover-bottom**, **cover-left**, **cover-right**: aligned to that edge of the anchor, centered on the other axis.
- class **cover-top-left**, **cover-top-right**, **cover-bottom-left**, **cover-bottom-right**: aligned to that corner of the anchor.

Distance from the anchor: custom property `--popover-offset` (default `10px`), on the popover or on any parent (`:root` for the whole page).

When there is not enough room on the chosen side the popover flips to the opposite side automatically.

It is preferable to get information about which positioning class to use from the user but if user specifies particular positioning just describing it then try to find best class automatically based on the descriptions.

In case user or AI is confused which class to use then propose user the link to main github page demo page where behaviour of classes is presented in interactive way:

https://stopsopa.github.io/popover/demo/vanilla/positions.html?t=1

user will be able to observe which class provides best positioning behaviour for the popover in question.

From that demo page user can also go to the main github page for more details with just one click on the ribbon widget.

</position>

<popover-js>

<h2>Anchor which is not a button: popover.js</h2>

Natively `popovertarget` works only on `<button>` and `<input>`, and `interestfor` only on `<button>` and `<a href>`.
On any other element (`<span>`, `<td>`, `<li>`, `<div>`) they are ignored. For such anchors load [popover.js](popover.js) once per page.
There is nothing to call and no class to add, it binds itself with event delegation on `document` (works for elements added later and in any framework):

```html
<link rel="stylesheet" href="popover.css" />
<script type="module" src="popover.js"></script>

<!-- click toggles, popovertargetaction="show" | "hide" | "toggle" is respected. tabindex="0": Enter / Space work too -->
<span popovertarget="p1" tabindex="0">anchor</span>
<div id="p1" popover data-popover class="bottom">content</div>

<!-- show on hover, hide on leave. Optional delays in ms: data-popover-hover="show:hide" (default 300:500) -->
<span popovertarget="p2" data-popover-hover>hover me</span>
<div id="p2" popover="manual" data-popover>content</div>
```

In React (any bundler): `import "./popover.css"; import "./popover.js";` once in the entry file.

Prefer the native `interestfor` for hover on `<button>` and `<a href>` (it also reacts to keyboard focus), use `data-popover-hover` for other elements.
Hover menus of any depth work: put each submenu inside of its row (`<li popovertarget data-popover-hover>` + `<ul popover>` inside),
moving from a row into its submenu, any level deep, keeps all the levels above open.

When the popover is opened from your own code, pass the anchor so the classes of popover.css have something to position against:

```js
popover.showPopover({ source: anchorElement }); // also togglePopover({ source })
```

</popover-js>

<toast>

<h2>Toasts: toast.js + toast.css (React: ToasterContextProvider.tsx)</h2>

Look of the snackbar of the Google Cloud console, API of the Toaster of Blueprint.

```html
<link rel="stylesheet" href="toast.css" />
<script type="module">
  import { show, dismiss, clear, getToasts, defaults } from "./toast.js";

  show({ message: "Saved", intent: "success" }); // message: text, never interpreted as HTML
  show({ html: "<b>Upload</b> failed", intent: "danger" }); // html: markup (never with input of the user)
  show({ message: domNode }); // any DOM node: your own buttons and their listeners work
  show({ message: "Deleted", action: { text: "Undo", onClick: undo } }); // text buttons on the right

  const toast = show({
    message: "Uploading...",
    timeout: 0,
    position: "bottom-left",
  }); // 0: until dismissed
  toast.update({ message: "Uploaded", timeout: 3000 }); // in place; also show({ key: "same key", ... })
  await toast.dismiss(); // animated
</script>
```

Options: `message`, `html`, `intent` ("none" | "primary" | "success" | "warning" | "danger"), `icon`, `action`
(one or an array of `{ text, onClick, dismiss }`), `timeout` (ms, 0: never), `position` ("top-left" | "top" |
"top-right" | "bottom-left" | "bottom" | "bottom-right"), `theme`, `colors`, `closeButton`, `pauseOnHover`,
`onDismiss(expired)`, `onRemove()`, `key`, `className`.

Colors: `theme` "light" (default), "dark", "auto" (light or dark as the system), "tinted" (background in the color
of the intent), "accent" (a stripe of that color), "brand" (filled blue), or your own:
`.toast[data-theme="mine"] { --toast-background: ...; --toast-color: ...; --toast-action: ...; }` + `theme: "mine"`.
`colors` sets single ones over the theme: `{ background, color, border, action, hover, primary, success, warning,
danger, accent }` (the custom properties `--toast-<name>`). Both are settings like the others (below).

Where the settings come from, the first one which gives it wins:

1. the options of `show()`
2. the toaster: `<popover-toaster position="bottom-left" timeout="8000" max-toasts="3">` (its `.defaults`
   property: any option), or the props of `<ToasterContextProvider>`
3. `defaults` exported by toast.js: every toaster of the page
4. built in: position "top-right", timeout 5000, theme "light", intent "none", close button, pause on hover

The module functions use `<popover-toaster default>` of the page or one they create. Other toasters: call their
methods (`element.show()`, `.dismiss(key)`, `.clear()`, `.getToasts()`).

React, once around the application (main.tsx), then `useToaster()` anywhere inside:

```tsx
import "./toast.css";
import {
  ToasterContextProvider,
  useToaster,
} from "./ToasterContextProvider.tsx";

createRoot(root).render(
  <ToasterContextProvider
    position="top-right"
    timeout={5000}
    maxToasts={5}
    theme="dark"
  >
    <App />
  </ToasterContextProvider>,
);

function Delete() {
  const { show } = useToaster(); // also dismiss, clear, getToasts
  return (
    <button
      onClick={() =>
        show({
          message: (
            <>
              Deleted <b>3</b> files
            </>
          ),
          action: { text: "Undo", onClick: undo },
        })
      }
    >
      Delete
    </button>
  );
}
```

`message` can be any React node: rendered with a portal, it has the context of the application. Providers can be
nested, `useToaster()` gives the closest.

</toast>

<framework-agnostic>

The formation of html using 'data-popover' attribute to activate our core-css styles is universal.

It can be used in vanilla html, react, angular, svelte and others.

It will work as long as basic underlying html will match to what is presented in examples above and [popover.css](popover.css) is loaded in the browser context.

Occasionally it will have to wrapped though with some standard react wrapper components or any other formation/structures specific to given framework.

Just do what is right for given framework context on top of what is presented in examples above.

</framework-agnostic>
