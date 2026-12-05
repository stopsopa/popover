#!/usr/bin/env bash
#
# Runs any command and starts it again whenever it exits on its own (crash or not),
# with exponential backoff between the attempts, until Ctrl+C (SIGINT) or SIGTERM.
#
#   /bin/bash bash/respawn.sh <command> [arguments...]
#   /bin/bash bash/respawn.sh ./node_modules/.bin/vite --port 5183
#   /bin/bash bash/respawn.sh node scripts/transpile.ts --watch
#
# Backoff: 1s, 2s, 4s ... up to RESPAWN_DELAY_MAX. When the command was running at least
# RESPAWN_HEALTHY seconds before it exited, it counts as healthy and the delay goes back to the minimum.
#
#   RESPAWN_DELAY_MIN=1  RESPAWN_DELAY_MAX=60  RESPAWN_HEALTHY=30   (seconds, env vars)
#
# DEMO - backoff in action: a command which crashes right after it starts, delay capped at 8s.
# Paste into a terminal (from the root of the repository), Ctrl+C to stop:
#
#   RESPAWN_DELAY_MAX=8 /bin/bash bash/respawn.sh /bin/bash -c 'echo "started at $(date +%T)"; exit 1'
#
# output (the delay doubles 1s, 2s, 4s, 8s and stays at the cap, see the times):
#
#   started at 21:41:15
#   respawn.sh [/bin/bash -c echo "started at $(date +%T)"; exit 1]: exited with code 1 after 0s, starting again in 1s (Ctrl+C to stop)
#   started at 21:41:16
#   respawn.sh [/bin/bash -c echo "started at $(date +%T)"; exit 1]: exited with code 1 after 0s, starting again in 2s (Ctrl+C to stop)
#   started at 21:41:18
#   respawn.sh [/bin/bash -c echo "started at $(date +%T)"; exit 1]: exited with code 1 after 0s, starting again in 4s (Ctrl+C to stop)
#   started at 21:41:22
#   respawn.sh [/bin/bash -c echo "started at $(date +%T)"; exit 1]: exited with code 1 after 0s, starting again in 8s (Ctrl+C to stop)
#   started at 21:41:30
#   respawn.sh [/bin/bash -c echo "started at $(date +%T)"; exit 1]: exited with code 1 after 0s, starting again in 8s (Ctrl+C to stop)
#   started at 21:41:38
#   ^C
#   respawn.sh [/bin/bash -c echo "started at $(date +%T)"; exit 1]: stopping
#
# The reset of the delay: a command which runs longer than RESPAWN_HEALTHY before it crashes
# starts again after RESPAWN_DELAY_MIN every time (here: runs 3s, healthy after 2s -> always 1s):
#
#   RESPAWN_HEALTHY=2 /bin/bash bash/respawn.sh /bin/bash -c 'echo "started at $(date +%T)"; sleep 3; exit 1'
#
# Children of the command are never left behind:
#   - stopping (Ctrl+C, SIGTERM): the whole process tree of the command is terminated (children of
#     children too, e.g. vite -> esbuild), SIGKILL for whatever is still alive after
#     RESPAWN_KILL_TIMEOUT seconds (default 5)
#   - the command exits on its own (crash): its children which outlived it were adopted by the system
#     (parent pid 1), they are found by the process group they still share with this script and terminated
#     before the next start
# Exit code: 130 after Ctrl+C, 143 after SIGTERM.

set -u

if [ "${#}" -eq 0 ]; then
  echo "usage: /bin/bash ${0} <command> [arguments...]" >&2
  exit 1
fi

DELAY_MIN="${RESPAWN_DELAY_MIN:-1}"
DELAY_MAX="${RESPAWN_DELAY_MAX:-60}"
HEALTHY="${RESPAWN_HEALTHY:-30}"
KILL_TIMEOUT="${RESPAWN_KILL_TIMEOUT:-5}"

NAME="respawn.sh [${*}]"

# stderr of this script, also when the stderr of a function is silenced (see on_signal)
exec 3>&2
CHILD=""

# pids of the whole tree under the given pid (children first, then their children...)
function tree {
  local PID
  for PID in $(pgrep -P "${1}" 2> /dev/null); do
    echo "${PID}"
    tree "${PID}"
  done
}

function stop_tree {
  local ROOT="${1}"
  local PIDS
  PIDS="${ROOT} $(tree "${ROOT}")"
  # shellcheck disable=SC2086
  kill -TERM ${PIDS} 2> /dev/null
  local I=0
  while [ "${I}" -lt "$((KILL_TIMEOUT * 10))" ]; do
    # shellcheck disable=SC2086
    kill -0 ${PIDS} 2> /dev/null || return 0 # none of them is alive
    sleep 0.1
    I=$((I + 1))
  done
  echo "${NAME}: still running after ${KILL_TIMEOUT}s, SIGKILL" >&3
  # shellcheck disable=SC2086
  kill -KILL ${PIDS} 2> /dev/null
  return 0
}

# process group of this script: the command and all its descendants share it (they don't call setsid)
PGID="$(ps -o pgid= -p "${$}" | tr -d ' ')"

# processes of this process group adopted by the system (parent pid 1): left behind by a command which died
function orphans {
  ps -A -o pid= -o ppid= -o pgid= | awk -v group="${PGID}" -v self="${$}" '$2 == 1 && $3 == group && $1 != self { print $1 }'
}

function stop_orphans {
  local PID
  local FOUND=0
  for PID in $(orphans); do
    FOUND=1
    stop_tree "${PID}"
  done
  if [ "${FOUND}" = "1" ]; then
    echo "${NAME}: terminated processes left behind by the command" >&3
  fi
}

function on_signal {
  local CODE="${1}"
  trap - INT TERM
  if [ -n "${CHILD}" ]; then
    echo -e "\n${NAME}: stopping" >&2
    # 2> /dev/null: bash reports "Terminated: 15 ..." for every job killed by a signal
    stop_tree "${CHILD}" 2> /dev/null
    wait "${CHILD}" 2> /dev/null
  fi
  stop_orphans 2> /dev/null
  exit "${CODE}"
}

trap 'on_signal 130' INT
trap 'on_signal 143' TERM

DELAY="${DELAY_MIN}"

while true; do
  START="$(date +%s)"

  # In the background, so this script stays in control of the signals and can clean up the tree.
  # "<&0": a background command would get /dev/null as stdin - keep the terminal (vite shortcuts: h, r, q...)
  "${@}" <&0 &
  CHILD="${!}"

  # "wait" returns early when a trapped signal arrives - the trap handles it and exits
  wait "${CHILD}"
  CODE="${?}"
  CHILD=""

  # Ctrl+C reaches the command too (same terminal). A command which handles SIGINT itself
  # (node/vite do) exits with 130 "normally", and then bash does not run the INT trap of this script:
  # 130 means the user pressed Ctrl+C, stop instead of starting it again
  if [ "${CODE}" = "130" ]; then
    on_signal 130
  fi

  stop_orphans

  RAN="$(($(date +%s) - START))"
  if [ "${RAN}" -ge "${HEALTHY}" ]; then
    DELAY="${DELAY_MIN}"
  fi

  echo "${NAME}: exited with code ${CODE} after ${RAN}s, starting again in ${DELAY}s (Ctrl+C to stop)" >&2

  # in the background too, so Ctrl+C interrupts the pause immediately
  sleep "${DELAY}" &
  CHILD="${!}"
  wait "${CHILD}"
  CHILD=""

  DELAY="$((DELAY * 2))"
  if [ "${DELAY}" -gt "${DELAY_MAX}" ]; then
    DELAY="${DELAY_MAX}"
  fi
done
