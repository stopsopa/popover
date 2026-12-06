# Hardlinks: files of the split skills

Config of `bash/hardlink/hardlink.ts`. Run it with `xx hardlink`
(= `NODE_OPTIONS= node bash/hardlink/hardlink.ts hardlink.md --aggressive`): copies gone stale are replaced with links.
Never with `--gitignore`, never list the copies in any `.gitignore`: they have to be committed, `npx skills add`
installs only what is in the repository.

Every skill in `_skills/` carries its own copy of the files it needs (the `skills` CLI installs only the
directory of a skill). The originals live in `popover/skills/popover/`. The copies are hardlinks, so they can not drift
while the originals are written in place, and they are committed: git stores them as ordinary files. A link
breaks when the original is replaced with a new file (git, an editor saving through a temporary file, Edit /
Write of an agent): the copy keeps the old content. Run the command: the original always wins.

(No arrow is written in this text on purpose: a line with one outside of a block is an error for `hardlink.ts`.)

`SKILL.md` files are not linked: each skill has its own. Why and how: `PLAN.md`, section 9.

Paths are relative to this file. One pair per line: original `->` copy, each a markdown link (click to open the file).

## popover-vanilla-tooltip

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-tooltip/popover.css](./_skills/vanilla/popover-vanilla-tooltip/popover.css)
[popover/skills/popover/popover.js](./popover/skills/popover/popover.js) -> [_skills/vanilla/popover-vanilla-tooltip/popover.js](./_skills/vanilla/popover-vanilla-tooltip/popover.js)
[popover/skills/popover/popover.ts](./popover/skills/popover/popover.ts) -> [_skills/vanilla/popover-vanilla-tooltip/popover.ts](./_skills/vanilla/popover-vanilla-tooltip/popover.ts)
[popover/skills/popover/popover.d.ts](./popover/skills/popover/popover.d.ts) -> [_skills/vanilla/popover-vanilla-tooltip/popover.d.ts](./_skills/vanilla/popover-vanilla-tooltip/popover.d.ts)
<!-- prettier-ignore-end -->

## popover-react-tooltip

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-tooltip/popover.css](./_skills/react/popover-react-tooltip/popover.css)
[popover/skills/popover/popover.js](./popover/skills/popover/popover.js) -> [_skills/react/popover-react-tooltip/popover.js](./_skills/react/popover-react-tooltip/popover.js)
[popover/skills/popover/popover.ts](./popover/skills/popover/popover.ts) -> [_skills/react/popover-react-tooltip/popover.ts](./_skills/react/popover-react-tooltip/popover.ts)
[popover/skills/popover/popover.d.ts](./popover/skills/popover/popover.d.ts) -> [_skills/react/popover-react-tooltip/popover.d.ts](./_skills/react/popover-react-tooltip/popover.d.ts)
[popover/skills/popover/popover-react.d.ts](./popover/skills/popover/popover-react.d.ts) -> [_skills/react/popover-react-tooltip/popover-react.d.ts](./_skills/react/popover-react-tooltip/popover-react.d.ts)
<!-- prettier-ignore-end -->

## popover-vanilla-toggletip

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-toggletip/popover.css](./_skills/vanilla/popover-vanilla-toggletip/popover.css)
<!-- prettier-ignore-end -->

## popover-react-toggletip

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-toggletip/popover.css](./_skills/react/popover-react-toggletip/popover.css)
<!-- prettier-ignore-end -->

## popover-vanilla-popover

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-popover/popover.css](./_skills/vanilla/popover-vanilla-popover/popover.css)
[popover/skills/popover/popover.js](./popover/skills/popover/popover.js) -> [_skills/vanilla/popover-vanilla-popover/popover.js](./_skills/vanilla/popover-vanilla-popover/popover.js)
[popover/skills/popover/popover.ts](./popover/skills/popover/popover.ts) -> [_skills/vanilla/popover-vanilla-popover/popover.ts](./_skills/vanilla/popover-vanilla-popover/popover.ts)
[popover/skills/popover/popover.d.ts](./popover/skills/popover/popover.d.ts) -> [_skills/vanilla/popover-vanilla-popover/popover.d.ts](./_skills/vanilla/popover-vanilla-popover/popover.d.ts)
<!-- prettier-ignore-end -->

## popover-react-popover

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-popover/popover.css](./_skills/react/popover-react-popover/popover.css)
[popover/skills/popover/popover.js](./popover/skills/popover/popover.js) -> [_skills/react/popover-react-popover/popover.js](./_skills/react/popover-react-popover/popover.js)
[popover/skills/popover/popover.ts](./popover/skills/popover/popover.ts) -> [_skills/react/popover-react-popover/popover.ts](./_skills/react/popover-react-popover/popover.ts)
[popover/skills/popover/popover.d.ts](./popover/skills/popover/popover.d.ts) -> [_skills/react/popover-react-popover/popover.d.ts](./_skills/react/popover-react-popover/popover.d.ts)
[popover/skills/popover/popover-react.d.ts](./popover/skills/popover/popover-react.d.ts) -> [_skills/react/popover-react-popover/popover-react.d.ts](./_skills/react/popover-react-popover/popover-react.d.ts)
<!-- prettier-ignore-end -->

## popover-vanilla-hover-card

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-hover-card/popover.css](./_skills/vanilla/popover-vanilla-hover-card/popover.css)
[popover/skills/popover/popover.js](./popover/skills/popover/popover.js) -> [_skills/vanilla/popover-vanilla-hover-card/popover.js](./_skills/vanilla/popover-vanilla-hover-card/popover.js)
[popover/skills/popover/popover.ts](./popover/skills/popover/popover.ts) -> [_skills/vanilla/popover-vanilla-hover-card/popover.ts](./_skills/vanilla/popover-vanilla-hover-card/popover.ts)
[popover/skills/popover/popover.d.ts](./popover/skills/popover/popover.d.ts) -> [_skills/vanilla/popover-vanilla-hover-card/popover.d.ts](./_skills/vanilla/popover-vanilla-hover-card/popover.d.ts)
<!-- prettier-ignore-end -->

## popover-react-hover-card

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-hover-card/popover.css](./_skills/react/popover-react-hover-card/popover.css)
[popover/skills/popover/popover.js](./popover/skills/popover/popover.js) -> [_skills/react/popover-react-hover-card/popover.js](./_skills/react/popover-react-hover-card/popover.js)
[popover/skills/popover/popover.ts](./popover/skills/popover/popover.ts) -> [_skills/react/popover-react-hover-card/popover.ts](./_skills/react/popover-react-hover-card/popover.ts)
[popover/skills/popover/popover.d.ts](./popover/skills/popover/popover.d.ts) -> [_skills/react/popover-react-hover-card/popover.d.ts](./_skills/react/popover-react-hover-card/popover.d.ts)
[popover/skills/popover/popover-react.d.ts](./popover/skills/popover/popover-react.d.ts) -> [_skills/react/popover-react-hover-card/popover-react.d.ts](./_skills/react/popover-react-hover-card/popover-react.d.ts)
<!-- prettier-ignore-end -->

## popover-vanilla-dropdown-menu

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-dropdown-menu/popover.css](./_skills/vanilla/popover-vanilla-dropdown-menu/popover.css)
<!-- prettier-ignore-end -->

## popover-react-dropdown-menu

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-dropdown-menu/popover.css](./_skills/react/popover-react-dropdown-menu/popover.css)
<!-- prettier-ignore-end -->

## popover-vanilla-nested-menu

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-nested-menu/popover.css](./_skills/vanilla/popover-vanilla-nested-menu/popover.css)
[popover/skills/popover/popover.js](./popover/skills/popover/popover.js) -> [_skills/vanilla/popover-vanilla-nested-menu/popover.js](./_skills/vanilla/popover-vanilla-nested-menu/popover.js)
[popover/skills/popover/popover.ts](./popover/skills/popover/popover.ts) -> [_skills/vanilla/popover-vanilla-nested-menu/popover.ts](./_skills/vanilla/popover-vanilla-nested-menu/popover.ts)
[popover/skills/popover/popover.d.ts](./popover/skills/popover/popover.d.ts) -> [_skills/vanilla/popover-vanilla-nested-menu/popover.d.ts](./_skills/vanilla/popover-vanilla-nested-menu/popover.d.ts)
<!-- prettier-ignore-end -->

## popover-react-nested-menu

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-nested-menu/popover.css](./_skills/react/popover-react-nested-menu/popover.css)
[popover/skills/popover/popover.js](./popover/skills/popover/popover.js) -> [_skills/react/popover-react-nested-menu/popover.js](./_skills/react/popover-react-nested-menu/popover.js)
[popover/skills/popover/popover.ts](./popover/skills/popover/popover.ts) -> [_skills/react/popover-react-nested-menu/popover.ts](./_skills/react/popover-react-nested-menu/popover.ts)
[popover/skills/popover/popover.d.ts](./popover/skills/popover/popover.d.ts) -> [_skills/react/popover-react-nested-menu/popover.d.ts](./_skills/react/popover-react-nested-menu/popover.d.ts)
[popover/skills/popover/popover-react.d.ts](./popover/skills/popover/popover-react.d.ts) -> [_skills/react/popover-react-nested-menu/popover-react.d.ts](./_skills/react/popover-react-nested-menu/popover-react.d.ts)
<!-- prettier-ignore-end -->

## popover-vanilla-hamburger-menu

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-hamburger-menu/popover.css](./_skills/vanilla/popover-vanilla-hamburger-menu/popover.css)
[popover/skills/popover/popover.js](./popover/skills/popover/popover.js) -> [_skills/vanilla/popover-vanilla-hamburger-menu/popover.js](./_skills/vanilla/popover-vanilla-hamburger-menu/popover.js)
[popover/skills/popover/popover.ts](./popover/skills/popover/popover.ts) -> [_skills/vanilla/popover-vanilla-hamburger-menu/popover.ts](./_skills/vanilla/popover-vanilla-hamburger-menu/popover.ts)
[popover/skills/popover/popover.d.ts](./popover/skills/popover/popover.d.ts) -> [_skills/vanilla/popover-vanilla-hamburger-menu/popover.d.ts](./_skills/vanilla/popover-vanilla-hamburger-menu/popover.d.ts)
<!-- prettier-ignore-end -->

## popover-react-hamburger-menu

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-hamburger-menu/popover.css](./_skills/react/popover-react-hamburger-menu/popover.css)
[popover/skills/popover/popover.js](./popover/skills/popover/popover.js) -> [_skills/react/popover-react-hamburger-menu/popover.js](./_skills/react/popover-react-hamburger-menu/popover.js)
[popover/skills/popover/popover.ts](./popover/skills/popover/popover.ts) -> [_skills/react/popover-react-hamburger-menu/popover.ts](./_skills/react/popover-react-hamburger-menu/popover.ts)
[popover/skills/popover/popover.d.ts](./popover/skills/popover/popover.d.ts) -> [_skills/react/popover-react-hamburger-menu/popover.d.ts](./_skills/react/popover-react-hamburger-menu/popover.d.ts)
[popover/skills/popover/popover-react.d.ts](./popover/skills/popover/popover-react.d.ts) -> [_skills/react/popover-react-hamburger-menu/popover-react.d.ts](./_skills/react/popover-react-hamburger-menu/popover-react.d.ts)
<!-- prettier-ignore-end -->

## popover-vanilla-context-menu

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-context-menu/popover.css](./_skills/vanilla/popover-vanilla-context-menu/popover.css)
<!-- prettier-ignore-end -->

## popover-react-context-menu

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-context-menu/popover.css](./_skills/react/popover-react-context-menu/popover.css)
<!-- prettier-ignore-end -->

## popover-vanilla-toast

<!-- prettier-ignore-start -->
[popover/skills/popover/toast.js](./popover/skills/popover/toast.js) -> [_skills/vanilla/popover-vanilla-toast/toast.js](./_skills/vanilla/popover-vanilla-toast/toast.js)
[popover/skills/popover/toast.ts](./popover/skills/popover/toast.ts) -> [_skills/vanilla/popover-vanilla-toast/toast.ts](./_skills/vanilla/popover-vanilla-toast/toast.ts)
[popover/skills/popover/toast.d.ts](./popover/skills/popover/toast.d.ts) -> [_skills/vanilla/popover-vanilla-toast/toast.d.ts](./_skills/vanilla/popover-vanilla-toast/toast.d.ts)
[popover/skills/popover/toast.css](./popover/skills/popover/toast.css) -> [_skills/vanilla/popover-vanilla-toast/toast.css](./_skills/vanilla/popover-vanilla-toast/toast.css)
<!-- prettier-ignore-end -->

## popover-react-toast

<!-- prettier-ignore-start -->
[popover/skills/popover/toast.js](./popover/skills/popover/toast.js) -> [_skills/react/popover-react-toast/toast.js](./_skills/react/popover-react-toast/toast.js)
[popover/skills/popover/toast.ts](./popover/skills/popover/toast.ts) -> [_skills/react/popover-react-toast/toast.ts](./_skills/react/popover-react-toast/toast.ts)
[popover/skills/popover/toast.d.ts](./popover/skills/popover/toast.d.ts) -> [_skills/react/popover-react-toast/toast.d.ts](./_skills/react/popover-react-toast/toast.d.ts)
[popover/skills/popover/toast.css](./popover/skills/popover/toast.css) -> [_skills/react/popover-react-toast/toast.css](./_skills/react/popover-react-toast/toast.css)
[popover/skills/popover/ToasterContextProvider.tsx](./popover/skills/popover/ToasterContextProvider.tsx) -> [_skills/react/popover-react-toast/ToasterContextProvider.tsx](./_skills/react/popover-react-toast/ToasterContextProvider.tsx)
<!-- prettier-ignore-end -->

## popover-vanilla-modal-dialog

<!-- prettier-ignore-start -->
[popover/skills/popover/modal.js](./popover/skills/popover/modal.js) -> [_skills/vanilla/popover-vanilla-modal-dialog/modal.js](./_skills/vanilla/popover-vanilla-modal-dialog/modal.js)
[popover/skills/popover/modal.ts](./popover/skills/popover/modal.ts) -> [_skills/vanilla/popover-vanilla-modal-dialog/modal.ts](./_skills/vanilla/popover-vanilla-modal-dialog/modal.ts)
[popover/skills/popover/modal.d.ts](./popover/skills/popover/modal.d.ts) -> [_skills/vanilla/popover-vanilla-modal-dialog/modal.d.ts](./_skills/vanilla/popover-vanilla-modal-dialog/modal.d.ts)
<!-- prettier-ignore-end -->

## popover-react-modal-dialog

<!-- prettier-ignore-start -->
[popover/skills/popover/modal.js](./popover/skills/popover/modal.js) -> [_skills/react/popover-react-modal-dialog/modal.js](./_skills/react/popover-react-modal-dialog/modal.js)
[popover/skills/popover/modal.ts](./popover/skills/popover/modal.ts) -> [_skills/react/popover-react-modal-dialog/modal.ts](./_skills/react/popover-react-modal-dialog/modal.ts)
[popover/skills/popover/modal.d.ts](./popover/skills/popover/modal.d.ts) -> [_skills/react/popover-react-modal-dialog/modal.d.ts](./_skills/react/popover-react-modal-dialog/modal.d.ts)
[popover/skills/popover/PopoverModal.tsx](./popover/skills/popover/PopoverModal.tsx) -> [_skills/react/popover-react-modal-dialog/PopoverModal.tsx](./_skills/react/popover-react-modal-dialog/PopoverModal.tsx)
<!-- prettier-ignore-end -->

## popover-vanilla-non-modal-dialog

<!-- prettier-ignore-start -->
[popover/skills/popover/modal.js](./popover/skills/popover/modal.js) -> [_skills/vanilla/popover-vanilla-non-modal-dialog/modal.js](./_skills/vanilla/popover-vanilla-non-modal-dialog/modal.js)
[popover/skills/popover/modal.ts](./popover/skills/popover/modal.ts) -> [_skills/vanilla/popover-vanilla-non-modal-dialog/modal.ts](./_skills/vanilla/popover-vanilla-non-modal-dialog/modal.ts)
[popover/skills/popover/modal.d.ts](./popover/skills/popover/modal.d.ts) -> [_skills/vanilla/popover-vanilla-non-modal-dialog/modal.d.ts](./_skills/vanilla/popover-vanilla-non-modal-dialog/modal.d.ts)
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-non-modal-dialog/popover.css](./_skills/vanilla/popover-vanilla-non-modal-dialog/popover.css)
<!-- prettier-ignore-end -->

## popover-react-non-modal-dialog

<!-- prettier-ignore-start -->
[popover/skills/popover/modal.js](./popover/skills/popover/modal.js) -> [_skills/react/popover-react-non-modal-dialog/modal.js](./_skills/react/popover-react-non-modal-dialog/modal.js)
[popover/skills/popover/modal.ts](./popover/skills/popover/modal.ts) -> [_skills/react/popover-react-non-modal-dialog/modal.ts](./_skills/react/popover-react-non-modal-dialog/modal.ts)
[popover/skills/popover/modal.d.ts](./popover/skills/popover/modal.d.ts) -> [_skills/react/popover-react-non-modal-dialog/modal.d.ts](./_skills/react/popover-react-non-modal-dialog/modal.d.ts)
[popover/skills/popover/PopoverModal.tsx](./popover/skills/popover/PopoverModal.tsx) -> [_skills/react/popover-react-non-modal-dialog/PopoverModal.tsx](./_skills/react/popover-react-non-modal-dialog/PopoverModal.tsx)
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-non-modal-dialog/popover.css](./_skills/react/popover-react-non-modal-dialog/popover.css)
<!-- prettier-ignore-end -->

## popover-vanilla-popconfirm

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-popconfirm/popover.css](./_skills/vanilla/popover-vanilla-popconfirm/popover.css)
<!-- prettier-ignore-end -->

## popover-react-popconfirm

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-popconfirm/popover.css](./_skills/react/popover-react-popconfirm/popover.css)
<!-- prettier-ignore-end -->

## popover-vanilla-combobox-list

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-combobox-list/popover.css](./_skills/vanilla/popover-vanilla-combobox-list/popover.css)
<!-- prettier-ignore-end -->

## popover-react-combobox-list

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-combobox-list/popover.css](./_skills/react/popover-react-combobox-list/popover.css)
<!-- prettier-ignore-end -->

## popover-vanilla-picker

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-picker/popover.css](./_skills/vanilla/popover-vanilla-picker/popover.css)
<!-- prettier-ignore-end -->

## popover-react-picker

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-picker/popover.css](./_skills/react/popover-react-picker/popover.css)
<!-- prettier-ignore-end -->

## popover-vanilla-coach-mark

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-coach-mark/popover.css](./_skills/vanilla/popover-vanilla-coach-mark/popover.css)
<!-- prettier-ignore-end -->

## popover-react-coach-mark

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-coach-mark/popover.css](./_skills/react/popover-react-coach-mark/popover.css)
<!-- prettier-ignore-end -->

## popover-vanilla-floating-toolbar

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/vanilla/popover-vanilla-floating-toolbar/popover.css](./_skills/vanilla/popover-vanilla-floating-toolbar/popover.css)
<!-- prettier-ignore-end -->

## popover-react-floating-toolbar

<!-- prettier-ignore-start -->
[popover/skills/popover/popover.css](./popover/skills/popover/popover.css) -> [_skills/react/popover-react-floating-toolbar/popover.css](./_skills/react/popover-react-floating-toolbar/popover.css)
[popover/skills/popover/popover-react.d.ts](./popover/skills/popover/popover-react.d.ts) -> [_skills/react/popover-react-floating-toolbar/popover-react.d.ts](./_skills/react/popover-react-floating-toolbar/popover-react.d.ts)
<!-- prettier-ignore-end -->
