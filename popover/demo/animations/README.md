# Animations of the UI components

On the guide (`../../guide.html`, tab "UI components") every name in the first column has an icon in the top
right corner of its cell. A press on it toggles a popover (it starts at left 420, top 210 of the window), which plays
a short svg animation: the one thing which makes this component what it is. It stays open until the icon
(or its x) is pressed again, a press on another icon switches the animation: one at a time. Arrow up / down
go to the previous / next row, the range in the popover sets the speed (0.2x ... 6x, default 5x). Which animation plays
and the speed are in the url (`?an=toast&sp=0.4`, `../urlState.ts`). The popover can be dragged by its header
anywhere on the screen (`../drag.ts`; `?ap=left.top`): it is placed by its top left corner and can be
made wider by its bottom right corner; "dock" glues it to the right edge of the window (`?ap=dock`).

Development page with all of them playing: http://localhost:5183/demo/animations/index.html
(`?only=<slug>` one, large; `?only=<slug>&t=1.5` paused at 1.5s of its timeline; `?speed=0.4`).

## How it is wired

```
animations/
  README.md        this file
  types.ts         type Animation, size of the stage (320 x 220)
  registry.ts      finds ./<slug>/index.ts (import.meta.glob, lazy: one chunk per animation)
  stage.ts         mount(host, animation): renders the svg, creates the gsap timeline, unmount() cleans up
  kit.ts           shared pieces: button(), pop(), box(), lines(), label(), cursor(), click()
  animations.css   the icon, the preview popover, classes of the scenes (a-*)
  preview.ts       icon(name) + preview(): used by ../guide.ts (toggle, arrow keys, speed)
  index.html, gallery.ts   the development page
  <slug>/index.ts  ONE ANIMATION = ONE DIRECTORY
```

- **A plugin is a directory.** `<slug>` is the name of the component (`Pattern.name` in `../useCases.ts`)
  lowercased, everything which is not a letter or digit replaced by `-`: "Badge / anchored label" ->
  `badge-anchored-label`. Nothing to register: a row whose directory exists gets the icon, a row without it
  has none.
- **The preview is the popover skill at work**: one shared `popover="manual"` (no light dismiss: it stays open,
  so the svg can be inspected in the dev tools), opened with `showPopover()` from a delegated click on the
  icons, closed by the same icon or by the `popovertargetaction="hide"` button inside; `toggle` (closed) stops
  the animation.
- gsap is a dependency (`pnpm add gsap`), loaded with the first animation shown, not with the page. Only the guide (built by
  Vite) uses this directory: the native JS demo pages do not.

## Writing an animation

`<slug>/index.ts` (more files in the directory are fine when it grows):

```ts
import { button, click, cursor, pop } from "../kit.ts";
import type { Animation } from "../types.ts";

export default {
  caption: "One sentence: the aspect of the component the animation shows.",
  svg: `...inner markup of <svg viewBox="0 0 320 220">, the scene in its initial state...`,
  play({ tl, gsap, $, $$, svg }) {
    // add tweens to tl
  },
} satisfies Animation;
```

`tooltip/index.ts` is the reference.

Rules:

1. **One idea.** Show the semantic core of the component, what distinguishes it from its neighbours in the
   table (a tooltip: appears on hover, no press. A toggletip: needs a press. A modal: the page behind is
   blocked). Not a tour of its features. 4 to 8 seconds, readable without the caption.
2. **Schematic, not a screenshot**: boxes, bars for text (`lines()`), a few short words where a word carries
   the meaning. Use the stage: the main elements large, nothing important closer than 8 units to the edge.
3. **Shared look**: build the scene with `kit.ts` and the `a-*` classes of `animations.css` (invoker = blue
   `button()`, floating thing = `pop()`, the pointer = `cursor()` + `click()`). Every press of the pointer
   goes through `click()`: it bursts at the tip of the pointer and leaves a mark on the stage where it
   happened, which fades out slowly. Another colour of a press (a right click): `tl.set(cursor, { color })`
   before `click()`. Need a piece others would use
   too? Do not edit the shared files while several animations are written in parallel: keep it in your
   directory and report it.
4. **Classes, not ids**, for the elements you animate (ids only for `<defs>`, prefixed with the slug).
   Inline styles / attributes for what the classes do not cover.
5. **Everything on `tl`**. The timeline loops forever (`repeat: -1`, 1.2s pause between rounds) and is killed
   when the preview closes. No `setTimeout`, no `requestAnimationFrame`, no listeners, no tweens outside of it
   (`gsap.set()` for the initial state is fine). The scene has to be back in its initial state when the
   timeline ends: gsap rewinds the tweens by itself, so mind only what you change in callbacks.
6. Only the gsap core (no plugins which need registering). Animate transforms / opacity / attributes
   (`attr: { r: 10 }`). `x` / `y` of gsap are svg units; an element positioned with `transform="translate()"`
   (the cursor) is moved in absolute coordinates.
7. Check it: `pnpm run typecheck`, `pnpm exec eslint demo/animations`, then look at it on the development page at
   several moments (`&t=`), and on the guide.
