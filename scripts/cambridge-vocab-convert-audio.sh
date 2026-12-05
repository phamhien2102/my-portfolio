#!/usr/bin/env bash
# Convert extracted Cambridge Vocabulary for IELTS WMA tracks → public MP3s.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${1:-$HOME/Downloads/Cambridge Vocabulary for IELTS/Audio/Audio}"
DEST="$ROOT/public/ielts/cambridge-vocab/audio"
mkdir -p "$DEST"

FFMPEG="$(command -v ffmpeg || true)"
if [[ -z "$FFMPEG" && -x "$ROOT/node_modules/ffmpeg-static/ffmpeg" ]]; then
  FFMPEG="$ROOT/node_modules/ffmpeg-static/ffmpeg"
fi
if [[ -z "$FFMPEG" ]]; then
  echo "ffmpeg not found. Install with: brew install ffmpeg" >&2
  echo "  or: npm install --no-save ffmpeg-static" >&2
  exit 1
fi

shopt -s nullglob
for f in "$SRC"/*.wma; do
  base="$(basename "$f" .wma)"
  # "05 2a" → u2a.mp3 ; "47 21" → u21.mp3 ; skip title track
  if [[ "$base" == "01 Title Information" ]]; then
    continue
  fi
  track="$(echo "$base" | sed -E 's/^[0-9]+[[:space:]]+//')"
  out="$DEST/u${track}.mp3"
  echo "→ $out"
  "$FFMPEG" -y -i "$f" -codec:a libmp3lame -q:a 4 "$out" </dev/null
done
echo "Done. Files in $DEST"
