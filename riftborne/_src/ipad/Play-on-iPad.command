#!/bin/zsh
cd "$(dirname "$0")" || exit 1
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"
if ! command -v node >/dev/null; then
  echo "The Mac Wi-Fi launcher needs Node.js. You can still open Riftborne-Frontier.html on this Mac."
  read -r "?Press Return to close."
  exit 1
fi
node support/host.cjs
if [ $? -ne 0 ]; then read -r "?Press Return to close."; fi
