---
filename: popover_modal_split_skills_and_hardlink_tooling.md
description: >
  Modal web component + React wrapper and its demo; splitting the big popover skill into 34 small
  per-component skills in _skills/ with hardlinked files; hardlink.ts --aggressive / --delete upstream,
  _skills/common.sh, xx build order and CI checks.
date: "2026-12-07 14:48:02"
---

# Conversation Context

## Overview

Work on the popover project (repository root `/Users/szdz/Workspace/STOPSOPA__popover/STOPSOPA__popover`,
GitHub `stopsopa/popover`, demos https://stopsopa.github.io/popover/, local dev http://localhost:5183/ via `xx dev`).
The project is a skill (`popover/skills/popover/SKILL.md` + `.ts`/`.css`/`.tsx` files) teaching an agent to
build floating UI with the native Popover API and CSS anchor positioning, plus a vite demo site.

Three threads, in order:

1. A **Modal** component (web component + React wrapper), its demo section and its part of the skill.
2. **Splitting the big skill** into 34 small per-component, per-technology skills in `_skills/`, with their
   files brought in as **hardlinks** (tool `bash/hardlink/hardlink.ts`, config `hardlink.md`).
3. **Upgrading the hardlink tool** upstream (new `--aggressive` and `--delete` flags) and wiring everything into
   `xx` commands and CI.

Detailed, authoritative description of thread 2 and 3 lives in `PLAN.md`, section 9 (kept up to date in this
conversation). This file captures decisions, reasoning and preferences around it.

## 1. Modal

- `popover/skills/popover/modal.ts` (+ generated `modal.js`, `modal.d.ts`): `<popover-modal>` custom element,
  built on `popover="manual"`, shadow DOM with `adoptedStyleSheets`, `::part()`, `--modal-*` custom properties.
  - attributes: `open` (the one which shows/hides it in vanilla), `header`, `width`, `backdrop`, `light-dismiss`,
    `close-button`, `animation` (`none` default | `scale` | `fade` | `slide-up` | `slide-down`),
    `buttons` (`right` | `left` | `center` | `between`)
  - slots `header`, `footer`, default; cancelable `close` event, `detail.reason` = `escape` | `close-button` |
    `backdrop`; methods `show` `close` `toggle` `requestClose`; focus trap + focus restore; global Esc stack.
  - look: Google Cloud Platform (user request).
- `popover/skills/popover/PopoverModal.tsx`: React `Modal` mirroring the element exactly (`open`, `onClose`,
  `onToggle`, `width`, `header`, `footer`, `backdrop`, `lightDismiss`, `closeButton`, `animation`, `buttons`).
  Controlled: prevents default of `close` when `open` prop is given. To animate out in React the component has
  to stay mounted (toggle `open`, don't unmount); `key` to reset.
- Requirements came from the reference `__linked/STOPSOPA__telazekah/src/sandbox/Modal.tsx`: backdrop click
  does NOT dismiss by default (`light-dismiss` enables it), Esc dismisses, content scrolls when taller than the
  window, blurred blocking backdrop optional, no CSS leaking.
- Demo: `popover/demo/vanilla/modal.html`, `popover/demo/react/modal.html`, registry `demo/demos.ts` slug
  `modal`, 10 progressive tabs (basic, backdrop, width, scroll, animation, buttons, header, events, styling,
  stack), each with knobs, live ace editors and "Use it in your project" snippets (`.use.htm` / `.use.tsx`).
  Knobs got boolean values support.
- Bug fixed: when hiding, the modal stretched to full height on the left during the exit animation -
  `place-items: center` was only under `:host(:popover-open)`, moved to base `:host` with `!important`.
- `[modal]` section added to the big `SKILL.md` (compact, vanilla + React).

## 2. Small skills in `_skills/`

- Naming: `_skills/<vanilla|react>/popover-<vanilla|react>-<component>/SKILL.md`, 17 components x 2 = 34:
  tooltip, toggletip, popover, hover-card, dropdown-menu, nested-menu, hamburger-menu, context-menu, toast,
  modal-dialog, non-modal-dialog, popconfirm, combobox-list, picker, coach-mark, floating-toolbar,
  badge-anchored-label.
- Why: the big `SKILL.md` is too large; an operator points the agent at one small skill.
- Content rules: vanilla skills contain no React; React skills contain no vanilla explanations but carry the
  vanilla files that power them.
- Descriptions as short as possible (`Tooltip, React. Only when the user names this skill.`) so the AI does
  not pick them on its own - the operator names them.
- Each small skill carries copies of the files it needs from `popover/skills/popover/`; the `skills` CLI installs
  only a skill's own directory. Copies are **hardlinks** locally, ordinary files in git, and **must be committed**
  (`npx skills add` installs only what is in the repository). Never gitignore them, never `--gitignore`.
- `hardlink.md` (root): 87 pairs `original -> copy` inside `<!-- prettier-ignore-start/end -->` blocks, one
  `##` section per skill. Pairs are written as **markdown links** `[path](./path) -> [path](./path)` so the IDE
  navigates on click (user request). No line with a spaced arrow outside a block (tool parses it as a pair).
- `SKILL.md` files are not linked; each skill has its own.
- `skills.sh.json`: `{"paths": ["./popover/skills", "./_skills"]}`; the CLI discovers 35 skills.
- Guide page (`popover/demo/guide.ts`): rightmost "skill" column - read-only input with the skill name
  (selects on focus, for copying) + small GitHub icon link to the skill's directory.
- `_skills/common.md`: short family note appended to every small `SKILL.md`.
  - Script `_skills/common.sh` (moved from `bash/skills/common.sh` at user request: belongs next to what it
    serves). It finds the section **by its header**, the first line of `common.md`
    (`## This skill is one of a family`): from that line to the end of `SKILL.md` is replaced with current
    `common.md`; no header = appended. Old `<!-- common.md vvv/^^^ -->` marker comments were dropped.
  - Edit `common.md` freely, run `xx skills`; only the header must stay unchanged (a changed header would
    append a second section). `--check` = change nothing, exit 1 when out of date.

## 3. Hardlink tool

### Facts verified empirically

| operation on the original                                  | hardlink                    |
| ---------------------------------------------------------- | --------------------------- |
| in-place write (`fs.writeFileSync`, shell `>`, transpile.ts) | survives                  |
| replace (temp + rename): Edit/Write tools of an agent, editors, `sed -i`, git checkout/pull | breaks, copy goes stale |
| delete the original                                        | copy stays, tool errors     |

The plain tool refuses a copy with other content (never decides which side wins).

### Decisions

- User rejected wrapper logic and `--undo`: instead the upstream tool got two flags.
  - `--aggressive` (first named `--fix`, renamed by the user because it overwrites whatever is in the way):
    path A wins; a copy "in the way" is replaced atomically and reported `OVERWRITTEN: <reason>` (was
    `FIXED:`). Still an error: missing path A, real directory under B. Not with `--unlink` / `--delete`.
  - `--delete`: removes every path B (files/symlinks only), then a plain run links from scratch. Not with
    `--unlink` / `--aggressive` / `--gitignore`.
- The tool's source of truth: `/Users/szdz/Workspace/SPECIAL_web/SPECIAL_web/bash/hardlink/`
  (= `__linked/SPECIAL_web`), two flavours `hardlink.ts` and `hardlink.sh`, tests in `tests/` (42 tests,
  040-042 added for the new flags). Workflow: change upstream, run both suites
  (`CALL="node .../hardlink.ts"` and `CALL="/bin/bash .../hardlink.sh"` `/bin/bash bash/hardlink/tests/test.sh`),
  only then copy `.ts` into this repo. Never edit the copy here.
- Root `hardlink.sh` wrapper was created, simplified (`--check` dropped - user: makes no sense), then removed
  entirely: `xx hardlink` = `node bash/hardlink/hardlink.ts hardlink.md --aggressive`.

### xx commands and CI

- `xx hardlink`: relink with `--aggressive`. `xx skills`: `_skills/common.sh`.
- `xx build` runs in order (user: "should run all in right order"): transpile (the `.js`/`.d.ts` are originals
  of the copies, so first) -> hardlink `--aggressive` -> `_skills/common.sh` -> typecheck -> lint -> vite build
  -> assemble.
- CI `.github/workflows/pages.yml`, same order but only checks: install -> `transpile:check` ->
  `hardlink.ts hardlink.md` (plain, no `--aggressive`: a committed stale copy fails) ->
  `_skills/common.sh --check` -> transpile -> typecheck -> lint -> build:vite -> assemble -> clean -> deploy.

## User Preferences (explicit)

- pnpm only, never npm (CLAUDE.md); asdf `.tool-versions`.
- Bash scripts: user's bash-scripting skill (no shebang, `_DIR` detection block, `${VAR}`, `[[ ]]`, heredocs,
  `echo "${0} error: ... VAR=>${VAR}<"`), called with `/bin/bash`.
- xx config: flat literal list of commands, don't touch the top of the file.
- Prefer features inside the tool over wrapper scripts; simpler is better (dropped `--check` of wrapper, then
  the wrapper).
- Every new demo/use case -> entry in `popover/demo/useCases.ts` + snippets; knobs update code live.
- Default modal animation `none`; GCP look.
- Never gitignore `_skills` copies.
- Names should say what they do (`--fix` -> `--aggressive`).

## Lessons

- After editing anything in `popover/skills/popover/` with the Edit/Write tools, run `xx hardlink` (links break).
- `NODE_OPTIONS=` is needed when running node here (a VS Code debugger bootloader is injected otherwise).
- Heredoc nesting with the same `EOF` terminator misfired once (commands ran with empty vars); write files with
  the Write tool instead of nested heredocs.

## Current State (2026-12-06)

- Done and verified: rename to `--aggressive` upstream (42/42 tests both flavours, `--fix` now an unknown option)
  and here (`bash/hardlink/hardlink.ts` identical to upstream, `xx.ts`, `hardlink.md`, `pages.yml`, `PLAN.md`,
  Claude memory note); `xx hardlink` -> 87 `Already linked`; `xx build` ran fully green; common.sh check clean.
- Not committed: everything after commit `6309bbd` in this repo (branch `small-skills`), and all hardlink tool
  changes in SPECIAL_web.
- `_skills/common.md` contains the typo `belvongs` (user's edit, possibly a propagation test); it has been
  propagated to all 34 `SKILL.md`.

## Open Questions / Next Steps

- Upstream `hardlink.js` (generated, gitignored) not regenerated: lacks `--delete` / `--aggressive`.
- Installed skill `~/.agents/skills/hardlink/` (dated 2026-12-05) predates both flags: reinstall after push.
- `xx prod` still uses `pnpm run build` (no lint, no `_skills` steps) - offered to switch it to `xx build`,
  no answer yet.
- Confirm/fix the `belvongs` typo in `common.md`.
- Commits in both repositories when the user asks (attribution `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`).
