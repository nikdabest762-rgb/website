#!/usr/bin/env bash
# Static preview build for hosts that serve from a sub-path (no API; forms run in demo mode).
set -euo pipefail
cd "$(dirname "$0")/.."
mv app/api .api-disabled
trap 'mv .api-disabled app/api' EXIT
rm -rf out
DEMO_EXPORT=1 NEXT_PUBLIC_DEMO=1 npx next build
python3 -I scripts/rename-next.py out
python3 -I scripts/demo-relative.py out
# drop files the preview host won't accept (names starting with "_"); unused by the app-router pages
find out -name '_*' -prune -exec rm -rf {} +
