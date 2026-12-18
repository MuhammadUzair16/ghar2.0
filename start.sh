#!/usr/bin/env bash
# Starts the dev server using the project-local Node (no global install needed).
cd "$(dirname "$0")"
export PATH="$PWD/.tools/node-v22.11.0-darwin-arm64/bin:$PATH"
[ -d node_modules ] || npm install --no-audit --no-fund
npm run dev -- --open
