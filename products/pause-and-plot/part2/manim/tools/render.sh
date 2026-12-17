#!/bin/bash
# Render one or more scenes:  tools/render.sh preview|full|hd F01 [F02 ...]
#   preview: 960x540 @ 15 fps (storyboard)   full/hd: 1920x1080 @ 30 fps
set -e
export PATH="$PATH:$HOME/Library/TinyTeX/bin/universal-darwin"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
MANIM="${MANIM:-/private/tmp/claude-502/s/662731510580/scratchpad/manimenv/bin/manim}"
q="$1"; shift
case "$q" in
  preview) R="-r 960,540 --fps 15" ;;
  full|hd) R="-r 1920,1080 --fps 30" ;;
  *) echo "quality must be preview or full"; exit 1 ;;
esac
cd "$HERE"
for id in "$@"; do
  f="scenes/$(echo "$id" | tr 'F' 'f').py"
  "$MANIM" render $R --disable_caching --media_dir media --progress_bar none -v WARNING "$f" "$id"
done
