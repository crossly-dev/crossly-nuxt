#!/usr/bin/env bash
# Until a sibling @crossly package is on npm, install it from its GitHub release tarball.
# CI only: package.json is restored with `git checkout -- package.json` right after `npm install`,
# so the published manifest always carries the normal semver range.
#
#   scripts/use-unpublished.sh <package> <owner/repo> <version>
set -euo pipefail
pkg="$1"
repo="$2"
version="$3"

if npm view "${pkg}@${version}" version >/dev/null 2>&1; then
  echo "${pkg}@${version} is on npm; installing from the registry."
  exit 0
fi

echo "${pkg}@${version} is not on npm yet; using the v${version} GitHub release of ${repo}."
mkdir -p .vendor
gh release download "v${version}" --repo "${repo}" --pattern '*.tgz' --dir .vendor --clobber
file="$(ls .vendor/*.tgz | head -n 1)"
npm pkg set "dependencies.${pkg}=file:${file}"
