
# Removes from popover/dist/ what should not be published on GitHub Pages, right before the artifact is packed
# (.github/workflows/pages.yml, step "clean before artifact"). Run locally after "xx build" to see the result:
#   /bin/bash .github/clean_before_artifact.sh
#
# Only dist/ is published (not the repository), and scripts/assemble.ts copies to it the skill AS IT IS:
# its sources and docs are not needed by the pages - they link to them on GitHub instead.
# Keep: *.html, *.js, *.css, assets, demo/vanilla/examples/**/*.htm (+ .use.htm, fetched by the pages).

_SHELL="$(ps -p $$ -o comm=)"; # bash || sh || zsh
_SHELL="$(basename ${_SHELL//-/})"
case ${_SHELL} in
  zsh)
    _DIR="$( cd "$( dirname "${(%):-%N}" )" && pwd -P )"
    ;;
  sh)
    _DIR="$( cd "$( dirname "${0}" )" && pwd -P )"
    ;;
  *)
    _DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd -P )"
    ;;
esac

set -e

DIST="${_DIR}/../popover/dist"

if [ ! -d "${DIST}" ]; then
  echo "${0}: error: ${DIST} doesn't exist, build first (xx build)" >&2
  exit 1
fi

cd "${DIST}"

set -x
# the skill: TypeScript sources, types and docs (the pages use only its .js and .css)
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.md" \) -print -delete
# source maps, dotfiles (.DS_Store, .gitignore ...)
find . -type f \( -name "*.map" -o -name ".*" \) -print -delete
# directories left empty
find . -mindepth 1 -type d -empty -print -delete
set +x

echo "${0}: what is left in $(pwd):"
find . -type f | sed -E 's/.*\.([^./]+)$/\1/' | sort | uniq -c | sort -rn
