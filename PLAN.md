# PLAN: what this project is and how it is built

Live: https://stopsopa.github.io/popover/ - repository: https://github.com/stopsopa/popover

## 1. The idea

Two products in one repository:

1. **The skill `popover`** (`popover/skills/popover/`): teaches a coding agent to build tooltips, dropdowns, menus,
   toasts, modals with the native Popover API and CSS anchor positioning. Its core is one stylesheet, `popover.css`
   (`data-popover` + a class like `bottom-left`), plus optional helpers.
2. **The demo site** (`popover/`): every feature of those APIs and of the skill, step by step, each example in
   two flavours: **native JS** (plain html, no bundler) and **React**. It is the proof that the skill works and
   the place a human goes to see and copy a solution.

Principles of the content:

- **Declarative first**: attributes and CSS, JavaScript only where they are not enough.
- **`popover.css` first**, raw anchor positioning only where no class fits.
- **One example = one idea**, minimal code, shown next to the running result.
- **Both flavours are the same example**: same ids, same texts, same behaviour, so they can be compared and
  switched in place.
- **Every example is complete**: what it presents, its code, and how to use it in your own project.
- **The skill's files are the source of truth**: the demos load them from the skill directory, nothing is
  duplicated.

## 2. Where things are

```
README.md                 public introduction, install commands
PLAN.md                   this file
DEV.md                    notes about publishing to skills.sh
xx.ts                     menu of the commands of the project (xx dev, xx build, xx prod ...)
bash/proc/respawn.sh      restarts a crashed process with growing delay (used by xx dev)
.github/workflows/pages.yml         CI: checks + build + GitHub Pages
.github/clean_before_artifact.sh    removes from dist/ what the site does not need
comprehensive_guide/      general notes how skills are published / installed (not about this demo)
demo/                     the first, legacy demo page (one html file). Not part of the site
__linked/                 other repositories linked for reference (not part of this project)

popover/                  THE PROJECT (vite, node >= 24)
  index.html              homepage: what is in the box + table of the demos (demo/home.ts)
  guide.html              guide: glossary / UI components / use cases (demo/guide.ts)
  gcp-css.css             look of forms and buttons of the frame (https://github.com/stopsopa/gcp-css)
  skills/popover/         THE SKILL: SKILL.md, popover.css, popover.ts, toast.ts, toast.css,
                          ToasterContextProvider.tsx, modal.ts, PopoverModal.tsx, popover-react.d.ts
                          (+ generated .js, .d.ts)
  queryparams/            url state library (https://github.com/stopsopa/queryParams), copied
  scripts/transpile.ts    .ts -> .js next to the source, file by file, no bundling
  scripts/assemble.ts     copies to dist/ what Vite does not build
  demo/
    demos.ts              REGISTRY: order, titles, texts, settings of every demo and example
    useCases.ts           texts of the guide: glossary, UI patterns, use cases, links to examples
    urlState.ts           everything kept in the url (all keys listed in its header)
    knobs.ts              radios which change values in the code of an example
    drag.ts, bindDrag.ts  draggable boxes (mouse, touch, pen), positions in the url
    demo.css, menu.css    look of the frame / of the menu examples
    tabs/                 vanilla-tabs (https://github.com/stopsopa/tabs): css + React component
    animations/           svg + gsap animations of the UI components of the guide (its README.md)
      <slug>/index.ts     one animation = one directory, found by itself (import.meta.glob)
      preview.ts          the icon in a cell + the popover playing the animation
      index.html          all of them on one page (development only)
    vanilla/
      <slug>.html         one page per demo, an empty shell
      page.ts             renders any demo page from the registry
      examples/<slug>/<name>.htm        the example
      examples/<slug>/<name>.use.htm    "Use it in your project" snippet
    react/
      <slug>.html         one page per demo
      main.tsx, Page.tsx  render any demo page from the registry
      knobs.tsx, Draggable.tsx, UrlBar.tsx
      examples/<slug>/<name>.tsx        the example (a component)
      examples/<slug>/<name>.use.tsx    "Use it in your project" snippet (not compiled, shown only)
```

## 3. Tech stack

| Part              | With                                                                                         |
| ----------------- | -------------------------------------------------------------------------------------------- |
| Language          | TypeScript everywhere, ES modules only                                                       |
| Native JS flavour | plain html + `<script type="module">`. No bundler: `.ts` is transpiled to `.js` next to it   |
| React flavour     | React 19, built by Vite (multi page: every demo is a real html file)                         |
| Homepage, guide   | plain html + TypeScript, built by Vite                                                       |
| State             | all of it in the url: queryparams (+ lz-string for edited code)                              |
| Tabs              | vanilla-tabs (nested), React `<Tabs>` of the same library                                    |
| Code editors      | `<ace-editor>` web component (cdn)                                                           |
| Forms, buttons    | gcp-css. Callouts: `<alert-box>` web component (cdn)                                         |
| `interestfor`     | polyfill always loaded, newest version: cdn in native JS, npm `interestfor` in React         |
| Checks            | `tsc -b`, eslint, `transpile:check`. Behaviour is verified with Playwright in Chrome by hand |
| Animations        | svg + gsap, in the guide only (loaded with the first animation shown)                        |
| Hosting           | GitHub Pages, built by GitHub Actions                                                        |

Why two build paths: the native JS pages must be exactly what a user without a bundler would write, so Vite
does not touch them. `transpile.ts` only strips types; `assemble.ts` copies the pages, the examples and the
skill to `dist/` at the same relative paths, so the same urls work locally and on GitHub Pages.

Generated files: `.js` + `.d.ts` of the skill are **committed** (the skill is installed straight from the
repository, it has to work without a build; CI fails when they are stale). `.js` of `demo/` is gitignored.

## 4. Commands

```sh
xx dev      # http://localhost:5183/  vite + transpile watch
xx build    # popover/dist/           = pnpm run build: transpile, typecheck, vite build, assemble
xx prod     # http://localhost:4184/popover/  static dist/, like GitHub Pages
xx type     # tsc -b
```

CI (`pages.yml`): `transpile:check` -> `transpile` -> `typecheck` -> `lint` -> `build:vite` -> `assemble` ->
`clean_before_artifact.sh` -> upload `dist/` -> deploy (main only).

## 5. Structure of the site

```
homepage (index.html)
  "Start here" -> guide.html
  what is in the box (files of the skill, links to GitHub)
  table: demo | React | Native JS

guide (guide.html)                      tabs, flavour of the links chosen with radios (?f)
  Glossary        native features: what it is, MDN, caniuse, demos
  UI components   names people use (tooltip, toast, dropdown ...) -> what builds them here
                  icon in the cell of a name: toggles a draggable popover (it can be docked to the right
                  edge of the window) with an svg animation of that component (arrow up / down: other
                  rows, range: speed)
  Use cases       a situation -> the solution, each step a link to the exact example

demo page (demo/<flavour>/<slug>.html)  11 demos: positions, declarative, hover, tooltips, anchors,
                                        styling, anchor, methods, toast, menu, modal
  url bar (the current url + copy)
  title, flavour, link "the same in React / native JS" (carries the whole state)
  tabs: About | 1. example | 2. example ...
    explanation + browser support links (caniuse, MDN)
    [checkbox: variant]  [radios: knobs]
    +--------------------+----------------------------------------------+
    | the example, live  | tabs: Code of this demo | Use it in your project |
    |                    | ace editor (+ "reset the code")              |
    +--------------------+----------------------------------------------+
```

Both flavours render the same page from `demos.ts`: `vanilla/page.ts` builds the DOM, `react/Page.tsx` is the
same thing as components.

## 6. Mechanisms of an example

| Mechanism       | What it does                                                                                                                                                                                         | Where                                          |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Live code       | native JS: an example without inline `<script>` is rendered from the editor, edits apply at once. With a script: editable, not run. React: source shown, never run from text                         | `vanilla/page.ts` (`isLive`)                   |
| Edited code     | kept in the url, compressed. "reset the code" removes it                                                                                                                                             | `urlState.ts` (`h` `x` `u` `v`)                |
| Use it          | second editor: the minimal version for the user's project, with what to load / import                                                                                                                | `<name>.use.htm`, `<name>.use.tsx`             |
| Variant         | a checkbox swaps the whole file: `<name>.<variant>.htm` / `.tsx`                                                                                                                                     | `Example.variant`                              |
| Knobs           | radios (text, number, boolean) write values into the code: `{{name}}` in html, `knob("name")` in JS / TSX. The code shown always has the chosen values; native JS runs exactly that code, React reads them with `useKnobs()` | `Example.knobs`, `knobs.ts`, `react/knobs.tsx` |
| Draggable boxes | `data-drag="name"` + `[data-drag-handle]` / `<Draggable name>`: to show flipping at the edges. Demo only, not part of the solution                                                                   | `drag.ts`, `bindDrag.ts`                       |
| Height          | room for absolutely positioned boxes                                                                                                                                                                 | `Example.height`                               |
| No code         | the example shows its code itself (the grid of positions)                                                                                                                                            | `Example.code: false`                          |
| Browser support | links to caniuse and MDN per example                                                                                                                                                                 | `Example.compat`, `features` in `demos.ts`     |

Everything a visitor changes is in the url (tab, sub-tab, code, variant, knobs, positions of boxes, grid
settings), so reload, back / forward and sharing a link restore the exact state, in both flavours.

## 7. Rules when changing the demos

1. **A new example**: an entry in `demos.ts` + four files with the same name: `.htm`, `.tsx`, `.use.htm`,
   `.use.tsx`. Same ids and texts in both flavours; ids prefixed per demo (`men-`, `toa-`, `anc-`, `mod-` ...), unique
   on the page (all examples of a page are in the DOM at once).
2. **The guide follows**: every new example / feature / use case gets its entry in `useCases.ts`. A link to an
   example which does not exist is shown red and struck through on the guide: check it.
3. **Settings are knobs**: a control which changes how the example is configured is declared in `demos.ts`,
   not written inside the example, so the code shown always matches. Controls which are the subject of the
   example itself (a checkbox the code reads) stay in it.
4. **Never `display` on a closed popover** (`> *` selectors match nested popovers too): `:popover-open` or
   `:not([popover])`.
5. **`interestfor` example = polyfill in it**, both flavours, and in its snippet.
6. **Snippets** load the skill from `./popover/` and are ESM only.
7. **A change in the skill's `.ts`**: `pnpm run transpile`, commit the generated `.js` / `.d.ts`. A change of
   behaviour or API: `SKILL.md`, the examples, the snippets and the guide in the same change.
8. **Verify in a browser**, both flavours, dev and `dist/`: typecheck and lint do not see broken behaviour.

## 8. The skill, briefly

| File                         | Role                                                                               |
| ---------------------------- | ---------------------------------------------------------------------------------- |
| `SKILL.md`                   | instructions for the agent: use case -> section -> files                           |
| `popover.css`                | placement classes, flipping, hover delays                                          |
| `popover.ts`                 | `popovertarget` on any element, `data-popover-hover` (nested levels stay open)     |
| `toast.ts` + `toast.css`     | `<popover-toaster>`, `show()` -> instance; themes, positions, 3 levels of defaults |
| `ToasterContextProvider.tsx` | React provider + `useToaster()`                                                    |
| `modal.ts`                   | `<popover-modal>`: backdrop, Esc, width, animations, slots. Look in its shadow DOM |
| `PopoverModal.tsx`           | React `<Modal>`: renders `<popover-modal>`, attribute = prop                       |
| `popover-react.d.ts`         | types of the attributes for React + TypeScript                                     |

Install: `npx skills add stopsopa/popover`. Details for users of the skill are in `SKILL.md`, not here.
