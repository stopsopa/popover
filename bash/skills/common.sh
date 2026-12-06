#
# Appends the content of _skills/common.md to every SKILL.md found in _skills/ (any depth).
#
# Why: _skills/ holds many small skills split from the big one (popover/skills/popover/SKILL.md), see
# PLAN.md section 9. A few lines are the same for all of them (they are one family, files with the same
# name are the same file, where changes belong). They are written once, in _skills/common.md, and this
# script puts them at the end of every SKILL.md, between two marker lines:
#
#   <!-- common.md vvv ... -->
#   ... content of _skills/common.md ...
#   <!-- common.md ^^^ -->
#
# Safe to run any number of times: a SKILL.md which already has the block gets it REPLACED with the current
# content of common.md (so editing common.md and running this again updates all of them), a SKILL.md without
# it gets it appended. A file which is already up to date is not touched.
# Never write anything below the block in a SKILL.md: it would be removed.
#
# Usage, from any directory:
#
#   /bin/bash bash/skills/common.sh            # update all SKILL.md
#   /bin/bash bash/skills/common.sh --check    # change nothing, exit 1 when any SKILL.md is out of date
#
# or through the menu of the project: xx skills
#

_SHELL="$(ps -p $$ -o comm=)"; # bash || sh || zsh
_SHELL="$(basename ${_SHELL//-/})"
case ${_SHELL} in
  zsh)
    _DIR="$( cd "$( dirname "${(%):-%x}" )" && pwd -P )"
    _0="$( basename "${(%):-%N}" )"
    _SCRIPT="${(%):-%N}"
    _BINARY="/bin/zsh"
    ;;
  sh)
    # be carefull this will not work when sourcing this file in sh shell
    # will though work when called /bin/sh my_script.sh from any shell
    _DIR="$( cd "$( dirname "${0}" )" && pwd -P )"
    _0="$( basename "${0}" )"
    _SCRIPT="${0}"
    _BINARY="/bin/sh"
    ;;
  *)
    _DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd -P )"
    _0="$( basename "${BASH_SOURCE[0]}" )"
    _SCRIPT="${BASH_SOURCE[0]}"
    _BINARY="/bin/bash"
    ;;
esac

_ROOT="$(cd "${_DIR}/../.." && pwd)"

GREEN=$'\033[32m'
YELLOW=$'\033[33m'
RESET=$'\033[0m'

SKILLS="${_ROOT}/_skills"
COMMON="${SKILLS}/common.md"

# a line which starts with MARKER begins the block, the line END closes it
MARKER="<!-- common.md vvv"
START="${MARKER} appended by bash/skills/common.sh from _skills/common.md: edit it there, nothing below this line -->"
END="<!-- common.md ^^^ -->"

CHECK="0"
if [[ "${1}" == "--check" ]]; then
  CHECK="1"
elif [[ -n "${1}" ]]; then
  echo "${0} error: unknown argument >${1}<, the only one allowed is --check"
  exit 1
fi

if [[ ! -f "${COMMON}" ]]; then
  echo "${0} error: file COMMON=>${COMMON}< doesn't exist"
  exit 1
fi

# $(...) removes the empty lines from the end
BLOCK="$(cat "${COMMON}")"

if [[ -z "${BLOCK}" ]]; then
  echo "${0} error: file COMMON=>${COMMON}< is empty, nothing to append"
  exit 1
fi

LIST="$(find "${SKILLS}" -type f -name SKILL.md | sort)"

if [[ -z "${LIST}" ]]; then
  echo "${0} error: no SKILL.md found in SKILLS=>${SKILLS}<"
  exit 1
fi

CHANGED="0"
TOTAL="0"

# IFS=\$'\\n' (not "\\n", which would also cut the letter n from the ends of a path)
while IFS=$'\n' read -r FILE; do
  TOTAL="$((TOTAL + 1))"

  # the skill itself: everything above the block (the whole file when there is no block yet)
  BODY="$(awk -v marker="${MARKER}" 'index($0, marker) == 1 { exit } { print }' "${FILE}")"

  if [[ -z "${BODY}" ]]; then
    echo "${0} error: nothing above the block of common.md in FILE=>${FILE}<"
    exit 1
  fi

  EXPECTED="$(printf '%s\n\n%s\n\n%s\n\n%s' "${BODY}" "${START}" "${BLOCK}" "${END}")"

  if [[ "${EXPECTED}" == "$(cat "${FILE}")" ]]; then
    echo "up to date: ${FILE#"${_ROOT}/"}"
    continue
  fi

  CHANGED="$((CHANGED + 1))"

  if [[ "${CHECK}" == "1" ]]; then
    echo "${YELLOW}out of date: ${FILE#"${_ROOT}/"}${RESET}"
    continue
  fi

  printf '%s\n' "${EXPECTED}" > "${FILE}"
  echo "${GREEN}updated:    ${FILE#"${_ROOT}/"}${RESET}"
done <<< "${LIST}"

if [[ "${CHECK}" == "1" && "${CHANGED}" != "0" ]]; then
  echo "${0} error: ${CHANGED} of ${TOTAL} SKILL.md files don't end with the current content of COMMON=>${COMMON}<, run: /bin/bash bash/skills/common.sh"
  exit 1
fi

cat <<EEE

  SKILL.md files: ${TOTAL}, changed: ${CHANGED}

EEE
