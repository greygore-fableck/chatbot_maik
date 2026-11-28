#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Keep the existing Flask start command compatible with Railway.
if [[ "${CHATBOT_SERVICE:-flask}" != "flask" ]]; then
  echo "Only the Flask website is supported." >&2
  exit 1
fi

cd "${SCRIPT_DIR}"
if [[ -x .venv/bin/python ]]; then
  exec .venv/bin/python app.py
fi
exec python3 app.py
