#!/bin/bash
# Render one or more scenes:  tools/render.sh preview|full|hd F01 [F02 ...]
#   preview: 960x540 @ 15 fps (storyboard)   full/hd: 1920x1080 @ 30 fps
# Manim comes from the repo's shared environment, tools/manim/.venv (build it with tools/manim/setup.sh).
# Set MANIM to use a different manim executable.
set -e
export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
ROOT="$(git -C "$HERE" rev-parse --show-toplevel)"
MANIM="${MANIM:-$ROOT/tools/manim/.venv/bin/manim}"
if [ ! -x "$MANIM" ]; then
  echo "manim not found at $MANIM: run $ROOT/tools/manim/setup.sh first" >&2
  exit 1
fi
q="$1"; shift
case "$q" in
  preview) R="-r 960,540 --fps 15" ;;
  full|hd) R="-r 1920,1080 --fps 30" ;;
  *) echo "quality must be preview or full"; exit 1 ;;
esac
cd "$HERE"
MEDIA="${MEDIA:-media}"   # a separate media dir lets two renders run at once
for id in "$@"; do
  f="scenes/$(echo "$id" | tr 'F' 'f').py"
  "$MANIM" render $R --disable_caching --media_dir "$MEDIA" --progress_bar none -v WARNING "$f" "$id"
done
