#!/usr/bin/env bash
# Build /, /about and the 12 case studies from the Lovable project. See docs/lovable/README.md.
set -euo pipefail

REPO="$(cd "$(dirname "$0")/../.." && pwd)"
HERE="$REPO/docs/lovable"
WORK="${TMPDIR:-/tmp}/lovable-work"
cd "$REPO"

branch="$(git rev-parse --abbrev-ref HEAD)"
if [ "$branch" = "main" ]; then
  echo "On main: build on a branch, check the preview, then merge." >&2
  exit 1
fi

python3 -I "$HERE/fetch_assets.py" --check

# Fresh copy of the download; node_modules is kept between runs to save time.
mkdir -p "$WORK"
rsync -a --delete --exclude node_modules --exclude .output --exclude out --exclude package-lock.json "$HERE/app/" "$WORK/"
python3 -I "$HERE/patch.py" "$WORK"

(cd "$WORK" && npm install --no-audit --no-fund --loglevel=error && NITRO_PRESET=node-server npm run build > build.log 2>&1) \
  || { tail -30 "$WORK/build.log"; exit 1; }

rm -rf "$WORK/out"
python3 -I "$HERE/prerender.py" "$WORK"
python3 -I "$HERE/check_output.py" "$WORK/out" "$WORK/.output/public" "$REPO"

rm -rf "$REPO/_lovable"
cp -R "$WORK/.output/public/_lovable" "$REPO/_lovable"
cp "$WORK/.output/public/favicon.svg" "$REPO/favicon.svg"
cp "$WORK"/out/*.html "$REPO/"
echo "Copied the pages, _lovable/ and favicon.svg into $REPO"
