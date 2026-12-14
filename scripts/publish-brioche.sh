#!/usr/bin/env bash
# Builds, tests and publishes every public Brioche package to npm, editor first.
#   ./scripts/publish-brioche.sh            # publish
#   DRY_RUN=1 ./scripts/publish-brioche.sh  # show what would be published
set -euo pipefail
cd "$(dirname "$0")/.."

PACKAGES=(
  brioche-editor
  brioche-editor-plugin-chart
  brioche-editor-plugin-code-syntax-highlight
  brioche-editor-plugin-color-syntax
  brioche-editor-plugin-table-merged-cell
  brioche-editor-plugin-uml
  brioche-editor-react
  brioche-editor-vue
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

for pkg in "${PACKAGES[@]}"; do
  version=$(npm pkg get version -w "${pkg}" | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>console.log(Object.values(JSON.parse(s))[0]))")
  if npm view "${pkg}@${version}" version > /dev/null 2>&1; then
    echo "skip  ${pkg}@${version} (already on npm)"
    continue
  fi
  echo "publish ${pkg}@${version}"
  npm publish -w "${pkg}" --access public ${DRY_RUN:+--dry-run}
done
