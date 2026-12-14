#!/usr/bin/env bash
# Builds, tests and publishes every public Brioche package to npm, editor first.
#   ./scripts/publish-brioche.sh            # publish
#   DRY_RUN=1 ./scripts/publish-brioche.sh  # show what would be published
set -euo pipefail
cd "$(dirname "$0")/.."

# Package folders, in publishing order (the editor first: the others depend on it).
DIRS=(
  apps/editor
  plugins/chart
  plugins/code-syntax-highlight
  plugins/color-syntax
  plugins/table-merged-cell
  plugins/uml
  apps/react-editor
  apps/vue-editor
)

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Working tree is not clean: commit or stash first." >&2
  exit 1
fi
if [[ -z "${DRY_RUN:-}" ]]; then
  npm whoami > /dev/null || { echo "Run 'npm login' first." >&2; exit 1; }
fi

npm ci --ignore-scripts
npm run build:brioche
npm run test:all

for dir in "${DIRS[@]}"; do
  pkg=$(node -p "require('./${dir}/package.json').name")
  version=$(node -p "require('./${dir}/package.json').version")
  if npm view "${pkg}@${version}" version > /dev/null 2>&1; then
    echo "skip  ${pkg}@${version} (already on npm)"
    continue
  fi
  echo "publish ${pkg}@${version}"
  npm publish -w "${pkg}" --access public ${DRY_RUN:+--dry-run}
done
