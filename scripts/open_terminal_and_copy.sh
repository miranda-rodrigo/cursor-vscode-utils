#!/usr/bin/env bash

set -euo pipefail

if [[ "$(uname)" != "Darwin" ]]; then
  echo "This script is macOS-only." >&2
  exit 1
fi

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <path> [more paths...]" >&2
  exit 1
fi

escape_for_applescript() {
  local input="$1"
  input="${input//\\/\\\\}"
  input="${input//"/\\\"}"
  printf "%s" "$input"
}

for p in "$@"; do
  if [[ -e "$p" ]]; then
    abs=$(cd "$(dirname "$p")" && pwd)/"$(basename "$p")"
  else
    abs="$p"
  fi

  # Copy the full path to the clipboard
  printf "%s" "$abs" | pbcopy

  # Determine directory to open
  if [[ -d "$abs" ]]; then
    dir="$abs"
  else
    dir="$(dirname "$abs")"
  fi

  esc_dir=$(escape_for_applescript "$dir")
  osascript -e 'tell application "Terminal" to activate' \
            -e "tell application \"Terminal\" to do script \"cd ${esc_dir}\""
done


