# Package manager: pnpm

This project uses **pnpm**, never npm (and no `package-lock.json` / `yarn.lock`).

- The node project lives in `popover/`, its lockfile is `popover/pnpm-lock.yaml` (committed).
- pnpm version is pinned in `popover/package.json` -> `"packageManager"`.
- Install: `cd popover && pnpm install` (CI: `pnpm install --frozen-lockfile`).
- Add a dependency: `pnpm add <pkg>` / `pnpm add -D <pkg>`; run scripts: `pnpm run <script>`.
- GitHub Actions (`.github/workflows/pages.yml`) use `pnpm/action-setup` + pnpm cache.
- `npx skills add ...` / `npm install interestfor` in README and demo snippets are instructions for users
  of the skill, not commands of this project: leave them.
