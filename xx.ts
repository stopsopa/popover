// github edit  : https://github.com/stopsopa/xx/edit/main/templates/xx.ts

// in order to run any xx command with custom export env var:
// (shopt -s expand_aliases; export ENVFILE=.env.ci; xx "docker up")

// 🚀 -
// ✅ -
// ⚙️  -
// 🗑️  -
// 🛑 -
// to call other xx commands from inside any xx command use:
//    shopt -s expand_aliases && source ~/.bashrc
// after that just do:
//   xx <command_name>
const S = "\\";
const GRAY = "\x1b[38;5;244m",
  BLACK = "\x1b[30m",
  RED = "\x1b[31m",
  GREEN = "\x1b[32m",
  YELLOW = "\x1b[33m",
  BLUE = "\x1b[34m",
  MAGENTA = "\x1b[35m",
  CYAN = "\x1b[36m",
  WHITE = "\x1b[37m",
  BOLD = "\x1b[1m",
  REVERSE = "\x1b[7m",
  RESET = "\x1b[0m";

const enter = `printf '\n${GREEN}Press Enter to continue (any other key exits)...${RESET}\n';old=$(stty -g);stty -icanon -echo
IFS= read -r -n1 k 2>/dev/null||IFS= read -r k;stty "$old"
[ -n "$k" ]&&exit 0;`;

const esc = `printf '\n${GREEN}Press any key to continue (Esc to exit)...${RESET}\n';old=$(stty -g);stty -icanon -echo
IFS= read -r -n1 k 2>/dev/null||IFS= read -r k;stty "$old"
[ "$k" = "$(printf '\\033')" ]&&exit 0;`;

type Command = {
  // required. Shell script, written to xx_generated.sh and executed with /bin/bash
  command: string;
  // default: name of the command. Shown under the menu for the selected row
  description?: string;
  // default: false = run straight away
  // true = ask "Run command?" first (XX_CONFIRM=false skips the question)
  confirm?: boolean;
  // default: false = executed with /bin/bash as a separate process
  // true = sourced in the current shell (cd, export, source venv/bin/activate stay after it ends)
  source?: boolean;
  // default: 0. Lower goes first: negative = top, positive = bottom
  // commands with the same order stay in the order of this file
  order?: number;
};

type Commands = Record<string, Command>;

type Ctx = {
  // arguments given after the name of the command: xx <name> [args]
  args: string[];
  // directory xx was called in. The script of the command is executed there,
  // also when this file lives somewhere else (xx --config <path>, XX_CONFIG)
  cwd: string;
  // absolute path of this file
  configPath: string;
  // absolute path of the directory of this file, to reach files living next to it:
  //   command: `/bin/bash "${ctx.configDir}/xx/tool.sh" "\${@}"`
  configDir: string;
};

// vite project with the demos lives in popover/
const DEV_PORT = "5183"; // xx dev
const PROD_PORT = "4184"; // xx prod
const PAGES_BASE_PATH = "/popover/"; // GitHub Pages serve a project from /<name of the repository>/

export default (setup: Commands, ctx: Ctx): Commands => {
  return {
    help: {
      command: `
set -e  
export NODE_OPTIONS=""
        
cat <<EEE

  🐙 GitHub: $(git ls-remote --get-url origin | awk '{\$1=\$1};1' | tr -d '\\n' | sed -E 's/git@github\\.com:([^/]+)\\/(.+)\\.git/https:\\/\\/github.com\\/\\1\\/\\2/g')

  demos of the Popover API (vite project in popover/):
    xx dev        http://localhost:${DEV_PORT}/                  vite dev mode + transpile watch
    xx build      popover/dist/                           what would be published
    xx prod       http://localhost:${PROD_PORT}${PAGES_BASE_PATH}          static files from popover/dist/, like GitHub Pages
    xx type  tsc -b

  the skill:      popover/skills/popover/  SKILL.md + popover.css popover.ts toast.ts toast.css (+ generated .js .d.ts)
                  the demos load the files from there
  the demos:      popover/demo/demos.ts (registry)  popover/demo/vanilla/  popover/demo/react/

  small skills:   _skills/<vanilla|react>/popover-<vanilla|react>-<component>/  one UI component each, split from the big one
    xx hardlink   link their files to the originals in popover/skills/popover/ again, stale copies replaced (pairs: hardlink.md)
    xx skills     put _skills/common.md at the end of every SKILL.md in _skills/

EEE

      `,
      description: "Status of all things",
      source: false,
      confirm: false,
    },
    [`dev`]: {
      command: `
set -e
export NODE_OPTIONS=""
cd "${ctx.configDir}/popover"

# restarts a command whenever it exits on its own (crash), with exponential backoff, until Ctrl+C.
# Stopping it terminates the whole process tree of the command. See the comment at the top of the file.
RESPAWN="${ctx.configDir}/bash/proc/respawn.sh"

# .js (+ .d.ts for the skill) next to .ts (skills/popover, demo, demo/vanilla) for the pages using native ESM
node scripts/transpile.ts

/bin/bash "\${RESPAWN}" node scripts/transpile.ts --watch &
WATCH_PID="\${!}"
trap 'kill -TERM "\${WATCH_PID}" 2> /dev/null; wait "\${WATCH_PID}" 2> /dev/null' EXIT

cat <<EEE

  ${GREEN}http://localhost:${DEV_PORT}/${RESET}

EEE

# port: DEV_PORT, read in vite.config.ts
DEV_PORT="${DEV_PORT}" /bin/bash "\${RESPAWN}" ./node_modules/.bin/vite "\${@}"
`,
      description: `local server in vite dev mode + transpile watch on port ${DEV_PORT}, both restarted when they crash (bash/proc/respawn.sh)  (extra arguments go to vite)`,
    },
    [`build`]: {
      command: `
set -e
export NODE_OPTIONS=""
cd "${ctx.configDir}/popover"

# the same steps as .github/workflows/pages.yml, in one go. Where CI only checks (fails when something is
# out of date), here it is made up to date. The order matters:
pnpm run transpile       # skills/popover: .js + .d.ts (committed), demo glue .js
                         # -> first: the .js / .d.ts are originals of the copies linked in the next step

# copies of the skill's files in _skills/ = its originals again (stale ones replaced), = xx hardlink
(cd "${ctx.configDir}" && node bash/hardlink/hardlink.ts hardlink.md --aggressive)

# _skills/common.md at the end of every SKILL.md in _skills/, = xx skills
/bin/bash "${ctx.configDir}/_skills/common.sh"

pnpm run typecheck       # tsc -b
pnpm run lint            # eslint
pnpm run build:vite      # homepage + React demos -> dist/
pnpm run assemble        # skill + native JS demos copied to dist/

cat <<EEE

  ${GREEN}popover/dist/ is ready${RESET} - serve it with: xx prod

EEE
`,
      description: `build entire site to popover/dist/ in order: transpile, relink _skills/ copies (--aggressive), common.md into _skills/ SKILL.md, type, lint, vite build, assemble - what GitHub Actions run`,
    },
    [`prod`]: {
      command: `
set -e
export NODE_OPTIONS=""
cd "${ctx.configDir}/popover"

pnpm run build

# GitHub Pages would serve this project from a subdirectory: https://stopsopa.github.io${PAGES_BASE_PATH}
# so serve dist/ the same way: plain static files (no vite) under PAGES_BASE_PATH
DIR="${PAGES_BASE_PATH}"
DIR="\${DIR#/}"
DIR="\${DIR%/}"
ROOT="\$(mktemp -d)"
trap 'rm -rf "\${ROOT}"' EXIT
ln -s "\$(pwd)/dist" "\${ROOT}/\${DIR}"

cat <<EEE

  ${GREEN}http://localhost:${PROD_PORT}/\${DIR}/${RESET}

EEE

python3 -m http.server "${PROD_PORT}" --bind 127.0.0.1 --directory "\${ROOT}"
`,
      description: `build + plain static server of popover/dist/ on port ${PROD_PORT} under ${PAGES_BASE_PATH}, like GitHub Pages`,
    },
    [`type`]: {
      command: `
set -e
export NODE_OPTIONS=""
cd "${ctx.configDir}/popover"

# tsconfig.json -> tsconfig.app.json  (browser code: skills/popover, demo/)
#               -> tsconfig.node.json (node code: scripts/, vite.config.ts)
./node_modules/.bin/tsc -b "\${@}"

cat <<EEE

  ${GREEN}🎉 All valid!${RESET}

EEE
`,
      description: `type entire TypeScript codebase in popover/: library, demos, scripts, configs  (extra arguments go to tsc -b)`,
    },
    [`hardlink`]: {
      command: `
set -e
export NODE_OPTIONS=""
cd "${ctx.configDir}"

# hardlink.md: pairs "original -> copy". The originals are the files of the big skill (popover/skills/popover/),
# the copies are what every small skill in _skills/ carries next to its SKILL.md (see PLAN.md, section 9).
# Run it after a clone / pull / checkout, after an original was edited by something which replaces the file
# (the link breaks, the copy goes stale) and after adding a pair to hardlink.md.
# --aggressive: a stale copy is replaced with the link (the original always wins); without it such copy is an error.
# node runs the .ts directly: nothing to transpile. Extra arguments go to it (--help lists them)
# NEVER --gitignore: the copies have to be committed, npx skills add installs only what is in the repository
node bash/hardlink/hardlink.ts hardlink.md --aggressive "\${@}"
`,
      description: `make the files of the small skills (_skills/) hardlinks of their originals in popover/skills/popover/ again, stale copies replaced. Pairs in hardlink.md  [bash/hardlink/hardlink.ts hardlink.md --aggressive]`,
    },
    [`skills`]: {
      command: `
set -e
cd "${ctx.configDir}"

# puts the current content of _skills/common.md at the end of every SKILL.md in _skills/
# (the section is found by its header = first line of common.md, replaced from there to the end: safe to run again)
/bin/bash _skills/common.sh "\${@}"
`,
      description: `append _skills/common.md to every SKILL.md in _skills/, or update it there  [_skills/common.sh]  (--check: change nothing, fail when out of date)`,
    },
    [`server`]: {
      command: `
PORT=4286
cat <<EEE

    http://localhost:\${PORT}
EEE

echo -e "\n      Press enter to continue\n"
read

TARGET="./"

# detect python version and run one or another version
cd "\${TARGET}"
if python3 -c "import http.server" > /dev/null 2>&1; then
    echo -e "\nrunning: python3 -m http.server \${PORT}\n"
    python3 -m http.server \${PORT}
elif python -c "import http.server" > /dev/null 2>&1; then
    echo -e "\nrunning: python -m http.server \${PORT}\n"
    python -m http.server \${PORT}
elif python -c "import SimpleHTTPServer" > /dev/null 2>&1; then
    echo -e "\nrunning: python -m SimpleHTTPServer \${PORT}\n"
    python -m SimpleHTTPServer \${PORT}
else
    echo -e "\nPython http server module not found\n"
    exit 1
fi
`,
      confirm: false,
    },

    ...setup,
  };
};
