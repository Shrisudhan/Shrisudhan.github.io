#!/usr/bin/env bash
# Builds data/CV.pdf from cv.html (and the data/*.js files it loads) with headless Chrome.
# Re-run after editing the CV data:  ./scripts/build-cv-pdf.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/data/CV.pdf"

CHROME="${CHROME:-}"
if [[ -z "$CHROME" ]]; then
  for c in \
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
    "/Applications/Chromium.app/Contents/MacOS/Chromium" \
    "$(command -v google-chrome || true)" \
    "$(command -v chromium || true)" \
    "$(command -v chromium-browser || true)"; do
    if [[ -n "$c" && -x "$c" ]]; then CHROME="$c"; break; fi
  done
fi
if [[ -z "$CHROME" ]]; then
  echo "Chrome/Chromium not found. Set CHROME=/path/to/chrome and retry." >&2
  exit 1
fi

# The page fetches web fonts and icons from CDNs, so this needs a network connection.
# virtual-time-budget gives the data scripts and fonts time to load before printing.
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --allow-file-access-from-files \
  --virtual-time-budget=10000 \
  --print-to-pdf="$OUT" \
  "file://$ROOT/cv.html" 2>/dev/null

echo "Wrote $OUT"
