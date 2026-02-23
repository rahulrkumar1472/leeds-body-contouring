#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

cd "$PROJECT_ROOT"

echo "[setup] Installing dependencies"
npm install

echo "[setup] Regenerating deterministic blog content"
node scripts/generate-blog-content.mjs

echo "[setup] Running lint"
npm run lint

echo "[setup] Running typecheck"
npm run typecheck

echo "[setup] Running production build"
npm run build

echo "[setup] Complete"
