#!/bin/bash
# Build the shared Manim CE environment used by every products/*/manim/tools/render.sh.
#   tools/manim/setup.sh          create .venv here (Python 3.11) and install requirements.txt
# Needs uv, and Homebrew's cairo, pango and pkg-config. LaTeX comes from TinyTeX (~/Library/TinyTeX),
# which render.sh puts on PATH itself.
set -e
cd "$(dirname "$0")"
uv venv --python 3.11 .venv
uv pip install --python .venv/bin/python -r requirements.txt
.venv/bin/manim --version
