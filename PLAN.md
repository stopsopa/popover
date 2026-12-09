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
- **`popover.css` is a universal file, downloaded from this repository** (https://github.com/stopsopa/popover,
  `popover/skills/popover/popover.css`). It is not bound to the `popover` skill: the small skills of `skills/`
  carry it, and so may skills of other repositories (like https://github.com/stopsopa/link-popup). Everywhere it
  is the same file, and the place to change it is here. That is why it is said in three places: the header
  comment of the file itself (it travels with every copy), the big `SKILL.md` (Files) and `skills/common.md`.

## 2. Where things are

```
README.md                 public introduction, install commands
PLAN.md                   this file
DEV.md                    notes about publishing to skills.sh
xx.ts                     menu of the commands of the project (xx dev, xx build, xx prod ...)
bash/proc/respawn.sh      restarts a crashed process with growing delay (used by xx dev)
bash/hardlink/hardlink.ts keeps pairs of files hardlinked, pairs in hardlink.md. A copy: its source and tests live elsewhere (section 9)
hardlink.md               original -> copy: which file of the big skill each small skill carries
skills.sh.json            where the skills CLI looks for skills: popover/skills, skills
skills/                  the big skill split into small ones, one UI component in one technology each (section 9)
  common.md               the few lines every small skill ends with
  common.sh               puts common.md at the end of every SKILL.md of skills/, or updates it there (xx skills)
  vanilla/popover-vanilla-<component>/   SKILL.md + hardlinked files, plain HTML / JS
  react/popover-react-<component>/       SKILL.md + hardlinked files, React
.github/workflows/pages.yml         CI: checks + build + GitHub Pages
.github/clean_before_artifact.sh    removes from dist/ what the site does not need
comprehensive_guide/      general notes how skills are published / installed (not about this demo)
demo/                     the first, legacy demo page (one html file). Not part of the site
__linked/                 other repositories linked for reference (not part of this project)

popover/                  THE PROJECT (vite, node >= 24)
  index.html              homepage: what is in the box + table of the demos (demo/home.ts)
  guide.html              guide: UI components / glossary / use cases (demo/guide.ts)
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
xx build    # popover/dist/           in order: transpile, xx hardlink, xx skills, typecheck, lint, vite build, assemble
xx prod     # http://localhost:4184/popover/  static dist/, like GitHub Pages
xx type     # tsc -b
xx hardlink # skills/: make the files of the small skills hardlinks of their originals again
xx skills   # skills/: put common.md at the end of every SKILL.md (--check: only verify)
```

CI (`pages.yml`), the same order, but it only checks what `xx build` makes up to date: `transpile:check` ->
`hardlink.ts hardlink.md` (no `--aggressive`) -> `skills/common.sh --check` -> `transpile` -> `typecheck` -> `lint` ->
`build:vite` -> `assemble` -> `clean_before_artifact.sh` -> upload `dist/` -> deploy (main only). The order: the
`.js` / `.d.ts` of the skill are originals of the `skills/` copies, so they are made (checked) first.

## 5. Structure of the site

```
homepage (index.html)
  "Start here" -> guide.html
  what is in the box (files of the skill, links to GitHub)
  table: demo | React | Native JS

guide (guide.html)                      tabs, flavour of the links chosen with radios (?f)
  UI components   names people use (tooltip, toast, dropdown ...) -> what builds them here
                  icon in the cell of a name: toggles a draggable popover (it can be docked to the right
                  edge of the window) with an svg animation of that component (arrow up / down: other
                  rows, range: speed)
  Glossary        native features: what it is, MDN, caniuse, demos
  Use cases       a situation -> the solution, each step a link to the exact example

demo page (demo/<flavour>/<slug>.html)  11 demos: positions, declarative, hover, tooltips, anchors,
                                        styling, anchor, methods, toast, menu, modal
  url bar (the current url + copy)
  title, flavour, link "the same in React / native JS" (carries the whole state)
  tabs: About | 1. example | 2. example ...Ŕ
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

## 9. Small skills: the big one split per UI component (`skills/`)

Written so that someone (or an agent) without the conversation which produced it can continue the work.

### What and why

- `popover/skills/popover/SKILL.md` grew to about 25 KB: every component, both technologies, in one file. An
  agent pointed to it reads all of it to build one tooltip.
- So it is split into **34 small skills**: one UI component in one technology each, about 3 to 9 KB. The
  operator points the agent to exactly the one needed.
- The big skill stays, unchanged, and stays the **source of truth**. The small ones are extracts of it.
- The components are the rows of the "UI components" tab of the guide (`patterns` in `demo/useCases.ts`):
  tooltip, toggletip, popover, hover-card, dropdown-menu, nested-menu, hamburger-menu, context-menu, toast,
  modal-dialog, non-modal-dialog, popconfirm, combobox-list, picker, coach-mark, floating-toolbar,
  badge-anchored-label. The slugs are the ones of `demo/animations/<slug>/`.

### Layout and naming (decided by the owner of the project)

```
skills/vanilla/popover-vanilla-<component>/SKILL.md   + the files that component needs
skills/react/popover-react-<component>/SKILL.md       + the files that component needs
skills/common.md                                      text shared by all of them
```

`name:` in the front matter = the name of the directory = `popover-<vanilla|react>-<component>`.

### Rules of the content of a small skill

| Rule                                                                                                    | Why                                                                                    |
| ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| One technology only: a vanilla skill has no React, a React skill has no vanilla instructions            | the point is to give the agent only what it needs                                      |
| A React skill carries the vanilla files which power it (`modal.js` for `PopoverModal.tsx`, `toast.js`)  | the directory has to be complete; it says "keep it next to", not how the file works   |
| Complete setup: what to load / import, the markup, the css, the script, then details and the rules      | usable with no other file read                                                         |
| It carries every file it needs, next to its `SKILL.md`                                                  | the `skills` CLI installs only the directory of a skill, a shared `../common/` is lost |
| `description:` as short as possible: "Tooltip, React. Only when the user names this skill."             | the operator points to them; an agent should not pick one on its own                   |
| Ends with the block of `common.md`                                                                      | below                                                                                  |

Which files a skill carries is decided per component (a toggletip needs only `popover.css`, a badge nothing):
the list is `hardlink.md`.

### Files: hardlinks, committed

- The files are **the same** as in `popover/skills/popover/` (`.css`, `.js`, `.ts`, `.d.ts`, `.tsx`). Copies
  would drift, so they are hardlinks: `hardlink.md` lists `original -> copy`, `xx hardlink`
  (`node bash/hardlink/hardlink.ts hardlink.md --aggressive`) makes them.
- They are **committed** (not gitignored, although the tool can do that): `npx skills add` reads the
  repository, a file which is not in git does not reach the user. Git stores a hardlink as an ordinary file.
- `SKILL.md` is never linked.

**When a link holds and when it breaks** (measured on 2026-12-06, macOS, not assumed):

| What happens to the original                                                   | The copy                                   | `hardlink.ts` alone                 |
| ------------------------------------------------------------------------------ | ------------------------------------------ | ----------------------------------- |
| written in place: `fs.writeFileSync` (`scripts/transpile.ts`), shell `>`       | follows at once, it is the same file       | "Already linked"                    |
| replaced by a new file: temporary file + rename, `sed -i`, Edit / Write tools of Claude Code | keeps the OLD content, silently | error: content does not match       |
| git writes it: `checkout`, `pull`, `merge`, `stash`, `rebase`                  | link broken; content equal or old          | relinks when equal, error otherwise |
| deleted                                                                        | stays, with its content                    | error: file A does not exist        |
| deleted and created again                                                      | keeps the OLD content                      | relinks when equal, error otherwise |

So the links survive `xx dev` / `pnpm run transpile` for the generated `.js` and `.d.ts`, but an edit of a
`.ts`, `.css` or `.tsx` by an agent, and every git operation which touches the file, breaks them without a
word. `hardlink.ts` refuses a copy with other content on purpose: it never decides which side is right.

**`--aggressive`** says it: path A wins. The option was added to the tool for this project (2026-12-06), first
named `--fix`, renamed the same day: it overwrites whatever is in the way, the name should warn about that. Together
with `--delete` (removes every path B, then a plain run links from scratch):

- with `--aggressive` a copy "in the way" (other content, broken symlink ...) is replaced atomically and reported as
  `OVERWRITTEN: <what was wrong>`. Everything else is validated as before, so nothing is changed when any original is
  missing (the copy may be the last place with that content), and a real directory is never removed.
- **`xx hardlink`** is that one line: `node bash/hardlink/hardlink.ts hardlink.md --aggressive`. No wrapper script.
- CI runs the plain `node bash/hardlink/hardlink.ts hardlink.md` (no `--aggressive`) right after `install`: a committed
  stale copy fails the build. A copy missing from git would be created there silently, not reported.

Where the tool lives: `bash/hardlink/hardlink.ts` here is a **copy**. The source, its bash port
(`hardlink.sh`, the same options and messages) and the tests for both are in another repository of the owner
(`SPECIAL_web`, `bash/hardlink/`, linked here as `__linked/SPECIAL_web`; tests:
`CALL="node $(pwd)/bash/hardlink/hardlink.ts" /bin/bash bash/hardlink/tests/test.sh`, tests 040 to 042 cover
`--aggressive` and `--delete`). Change it there, run both suites, then copy the `.ts` here. Never edit the copy.

First version of `hardlink.sh` (same day) did the job itself in bash: parsed `hardlink.md`, compared, removed
the stale copies, then called the tool. Replaced by `--aggressive` in the tool: one parser instead of two, atomic
replacement (a copy is never missing), and every other project using the tool gets it. Then the wrapper
shrank to that one line and was removed: `xx hardlink` calls the tool. A `--check` mode went with it: the plain
run of the tool (CI) is that check.

A change made directly in a copy in `skills/` is lost on the next `xx hardlink`: edit the original.

### `common.md`

A few lines which are true for all small skills: they are one family split from `popover`, do not read the
siblings, a file with the same name in two of them is the same file, changes to the files belong upstream.
Kept very short on purpose: it is repeated in every skill, and an agent given three skills reads it three
times.

`skills/common.sh` (`xx skills`) puts it at the end of every `SKILL.md` found in `skills/`. The section is
found by its header, the first line of `common.md` (`## This skill is one of a family`): everything from that
line to the end of the `SKILL.md` is replaced with the current `common.md`, no header = appended. So edit
`common.md`, run, all 34 are updated; a file which is already right is not touched. Only the header has to stay
the same (a changed one would not find the old section: it would be appended below it). `--check` changes
nothing and fails when one is out of date. Nothing may be written below the section. (Earlier the block sat
between `<!-- common.md vvv -->` / `<!-- common.md ^^^ -->` comments, with the script in `bash/skills/`:
dropped, the header is enough and the script belongs next to what it serves.)

### Discovery by the `skills` CLI

`skills.sh.json` in the root lists `./popover/skills` and `./skills`. Without it the CLI found everything
only through its last-resort search of the whole repository, which stops working the day anything appears in
one of the standard folders (`skills/`, `.claude/skills/` ...). Verified with
`pnpm dlx skills add . --list`: 35 skills (34 + `popover`).

Install one: `npx skills add stopsopa/popover --skill popover-react-tooltip`.

### The guide

The "UI components" table has a last column, "skill": links to the two directories on GitHub
(`Pattern.skill` in `demo/useCases.ts`, rendered by `demo/guide.ts`). The last row, "Link popup", shows one skill of another repository
(`Pattern.external`): https://github.com/stopsopa/link-popup.

### Decisions

- **No row for "Disclosure"**: it is `<details>`, not a popover (it stays in the glossary, "Related, not a
  popover").
- **Context menu at the pointer**: the small skill adds one thing the big one does not have, setting
  `left` / `top` from the event (no `data-popover`). It is the one case where coordinates are right.
- **Non-modal dialog** shows two ways: `<popover-modal backdrop="false">` and a bare `popover="manual"`.
- The `SKILL.md` files were produced once from shared pieces of text and are now **plain files, edited
  directly**. The positions table, the polyfill note and the rules are repeated in most of them.

### When something changes

| Change                                                    | Do                                                                                         |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| a file of the big skill (`.ts`, `.css`, `.tsx`)           | `pnpm run transpile`, then `xx hardlink` (the edit may have broken the link), commit `skills/` too |
| after `git pull` / `checkout` / `merge`                   | `xx hardlink`                                                                              |
| behaviour or API described in the big `SKILL.md`          | the same change in every small skill which describes it (both technologies)                |
| a small skill needs one more file                         | a pair in `hardlink.md`, `xx hardlink`, a row in the Files table of its `SKILL.md`         |
| a new UI component                                        | two directories + `SKILL.md`, pairs in `hardlink.md`, its name in `common.md`, `xx hardlink`, `xx skills`, `skill:` of its row in `useCases.ts` |
| text shared by all                                        | `skills/common.md`, then `xx skills`                                                      |

### Open

- CI checks that the committed copies have the content of the originals (plain `hardlink.ts` run). It does
  not check that a copy is missing from git, nor that `common.md` is appended (`xx skills --check` exists, it is
  not in the workflow).
- The `hardlink` skill installed for the agent (`~/.claude/skills/hardlink/`) still has the tool without
  `--aggressive` / `--delete` until it is updated from its source.
- Nothing runs `xx hardlink` automatically (not `xx dev`, not `xx build`, no git hook): it is a manual step,
  CI is the safety net.
- Keeping 34 files in step with the big one is manual. If that becomes a burden: generate them from pieces.
- The small skills are not published on skills.sh until each one is installed once (it learns from installs).
