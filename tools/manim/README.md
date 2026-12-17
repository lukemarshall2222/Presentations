# manim

The Manim Community Edition environment for the calculus videos: every `products/*/manim/tools/render.sh` runs the `manim` in `.venv/` here.

- **Version:** Manim CE 0.22.1 on Python 3.11, with `typst` 0.15.2. Every package is pinned in `requirements.txt`.
- **Build or rebuild it:** `tools/manim/setup.sh`. It needs `uv` and Homebrew's `cairo`, `pango` and `pkg-config`.
- **LaTeX:** TinyTeX in `~/Library/TinyTeX`. `render.sh` adds it to `PATH` itself.
- **Another manim:** set `MANIM=/path/to/manim` before running `render.sh`.

`.venv/` is ignored by git.

The project scripts `tools/stills.py`, `tools/concat.py` and `tools/meta.py` need Pillow, which this environment has. From a project's `manim/` folder, run them as `"$(git rev-parse --show-toplevel)/tools/manim/.venv/bin/python" tools/meta.py`. They also use the ffmpeg bundled with Remotion, at `products/sketches-are-cheap/video/node_modules/@remotion/compositor-darwin-arm64`.
