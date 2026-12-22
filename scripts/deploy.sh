#!/usr/bin/env bash
# Builds the site, pulls in the experiments and publishes to the gh-pages branch.
# It adds a normal commit and never force pushes, because history on this repo is protected.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ -n "$(git status --porcelain)" ]; then echo "Commit your changes first."; exit 1; fi
git fetch --quiet origin
if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then echo "Push to main (or pull) first, so the live site matches it."; exit 1; fi

npm run release

site="$(pwd)"
pages="$(mktemp -d)"
trap 'cd "$site"; git worktree remove --force "$pages" 2>/dev/null || true' EXIT
git worktree add --quiet --detach --force "$pages" origin/gh-pages
cd "$pages"
git rm -rq --ignore-unmatch .
cp -r "$site/dist/." .
touch .nojekyll
git add -A
if git diff --cached --quiet; then echo "Nothing has changed."; exit 0; fi
git commit --quiet -m "deploy: ${1:-$(git -C "$site" log -1 --format=%s)}"
git push --quiet origin HEAD:gh-pages
echo "Published. The live site updates in about a minute and a half."
