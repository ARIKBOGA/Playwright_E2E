#!/usr/bin/env bash
set -euo pipefail

npx playwright test --grep "@smoke" --workers=${PARALLEL_WORKERS:-2}
