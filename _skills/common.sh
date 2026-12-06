#
# Puts the content of _skills/common.md (next to this script) at the end of every SKILL.md found in _skills/
# (any depth), or replaces it there with the current content.
#
# Why: _skills/ holds many small skills split from the big one (popover/skills/popover/SKILL.md), see
# PLAN.md section 9. A few lines are the same for all of them (they are one family, files with the same
# name are the same file, where changes belong). They are written once, in _skills/common.md, and this
# script copies them to every SKILL.md.
#
# How the section is found: by its header = the first line of common.md ("## This skill is one of a family").
# In a SKILL.md everything from the line equal to that header down to the end of the file is the section:
#   - header found:     the section is replaced with the current content of common.md (only when different)
#   - header not found: common.md is appended at the end, after one empty line
# So edit common.md freely and run this again, every SKILL.md gets the new text. Only the header (first line
# of common.md) must stay the same: after changing it, the old section would not be found and the new one
# would be appended below it (then remove the old one by hand).
# Never write anything below the section in a SKILL.md: it would be removed.
#
# Usage, from any directory:
#
#   /bin/bash _skills/common.sh            # update all SKILL.md
#   /bin/bash _skills/common.sh --check    # change nothing, exit 1 when any SKILL.md is out of date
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

_ROOT="$(cd "${_DIR}/.." && pwd)"

GREEN=$'\033[32m'
YELLOW=$'\033[33m'
RESET=$'\033[0m'

COMMON="${_DIR}/common.md"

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
HEADER="$(head -n 1 "${COMMON}")"

if [[ "${HEADER}" != "## "* ]]; then
  echo "${0} error: the first line of COMMON=>${COMMON}< has to be a markdown header (## ...), it is HEADER=>${HEADER}<"
  exit 1
fi

LIST="$(find "${_DIR}" -type f -name SKILL.md | sort)"

if [[ -z "${LIST}" ]]; then
  echo "${0} error: no SKILL.md found in _DIR=>${_DIR}<"
  exit 1
fi

CHANGED="0"
TOTAL="0"

# IFS=$'\n' (not "\n", which would also cut the letter n from the ends of a path)
while IFS=$'\n' read -r FILE; do
  TOTAL="$((TOTAL + 1))"

  # the skill itself: everything above the header (the whole file when there is no section yet),
  # $(...) removes the empty lines from its end
  BODY="$(awk -v header="${HEADER}" '$0 == header { exit } { print }' "${FILE}")"

  if [[ -z "${BODY}" ]]; then
    echo "${0} error: nothing above the header HEADER=>${HEADER}< in FILE=>${FILE}<"
    exit 1
  fi

  EXPECTED="$(printf '%s\n\n%s' "${BODY}" "${BLOCK}")"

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
  echo "${0} error: ${CHANGED} of ${TOTAL} SKILL.md files don't end with the current content of COMMON=>${COMMON}<, run: /bin/bash _skills/common.sh"
  exit 1
fi

cat <<EEE

  SKILL.md files: ${TOTAL}, changed: ${CHANGED}

EEE
