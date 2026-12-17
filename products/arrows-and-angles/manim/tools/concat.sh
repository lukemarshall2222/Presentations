#!/bin/bash
# Superseded by tools/concat.py (pads audio and adds the 0.3 s holds between scenes).
set -e
HERE="$(cd "$(dirname "$0")/.." && pwd)"
FF=/Users/mars2292/repos/presentations/products/sketches-are-cheap/video/node_modules/@remotion/compositor-darwin-arm64
export DYLD_LIBRARY_PATH="$FF"
cd "$HERE"; mkdir -p out
: > out/list.txt
for i in $(seq -w 1 30); do echo "file '../media/videos/f$i/1080p30/F$i.mp4'" >> out/list.txt; done
"$FF/ffmpeg" -y -f concat -safe 0 -i out/list.txt -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k out/arrows-and-angles.mp4
