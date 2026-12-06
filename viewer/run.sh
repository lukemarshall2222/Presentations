#!/usr/bin/env bash
# Start the local video viewer: http://127.0.0.1:5000 (PORT=xxxx to change it).
# Makes viewer/.venv with Flask the first time.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
if [ ! -x "$here/.venv/bin/python" ]; then
  python3 -m venv "$here/.venv"
  "$here/.venv/bin/pip" install -q -r "$here/requirements.txt"
fi
echo "Viewer: http://127.0.0.1:${PORT:-5000}"
exec "$here/.venv/bin/python" "$here/app.py"
