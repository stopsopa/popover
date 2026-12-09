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
