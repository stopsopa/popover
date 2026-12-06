# popover

**👉 Demo: https://stopsopa.github.io/popover/**

Tooltips, dropdowns, menus, toasts and modals with the **native browser Popover API** and **CSS anchor
positioning**: no positioning library, no z-index, no JavaScript math. It is two things:

- **an agent skill** (`popover`): teaches your coding agent to build such elements the native way, with one small
  stylesheet (`popover.css`: `data-popover` + a class like `bottom-left` places an element next to its anchor and
  flips it when there is no room) and optional helpers (`popover.js`, toasts, a modal web component, React bindings);
- **a demo site** of every feature, step by step, each one in plain HTML / JavaScript and in React, with live code
  and a "use it in your project" snippet. Start with [the guide](https://stopsopa.github.io/popover/guide.html):
  common UI patterns (tooltip, dropdown, menu bar, toast ...) and links straight to the solution.

Links:

- Demo: https://stopsopa.github.io/popover/
- The skill (all its files): [popover/skills/popover/](popover/skills/popover/), instructions in [SKILL.md](popover/skills/popover/SKILL.md)
- skills.sh: https://www.skills.sh/stopsopa/popover
- Dev notes: [DEV.md](DEV.md), the demo project: [popover/README.md](popover/README.md)

# Install the skill

```sh
# in your project (asks for which agents)
npx skills add stopsopa/popover

# only this skill, globally (all your projects), for Claude Code, no questions
npx skills add stopsopa/popover --skill popover --global --agent claude-code --yes

# see what the repository offers, without installing
npx skills add stopsopa/popover --list

# later: get the newest version (without --project / --global it asks which installation)
npx skills update popover --project   # installed with the first command
npx skills update popover --global    # installed with --global
```

## One component only

The skill above covers everything in one file. The same content is also split into small skills, one UI
component in one technology each: `popover-<vanilla|react>-<component>` (tooltip, toggletip, popover, hover-card,
dropdown-menu, nested-menu, hamburger-menu, context-menu, toast, modal-dialog, non-modal-dialog, popconfirm,
combobox-list, picker, coach-mark, floating-toolbar, badge-anchored-label). They live in [\_skills/](_skills/),
the [guide](https://stopsopa.github.io/popover/guide.html?t=1) links each one. Point your agent to them by name.

```sh
npx skills add stopsopa/popover --skill popover-react-tooltip
npx skills add stopsopa/popover --skill popover-vanilla-modal-dialog
```

# Examples of prompts

```
Use popover api skill to render element with id **popover** on top of button
with class **trigger**.
Use class **bottom** for positioning the popover.
Popover should show and hide (toggle) every time I press **button.trigger**
In the corner of the popover render "x" button which once clicked should close the popover.
```

(To find a positioning class you like, open [the grid of positions](https://stopsopa.github.io/popover/demo/vanilla/positions.html?t=1) on the demo page.)

```
Use popover api skill to show popover (element with id **popover**) every time
user hovers over element with class **.hover**.
Use positioning class **right-top** from available list
```

```
Use popover api skill to add toasts to my React app: ToasterContextProvider in main.tsx,
bottom-right, dark theme, 8 seconds, and a "Deleted" toast with an Undo button after removing a row.
```
