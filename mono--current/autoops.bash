#!/usr/bin/env bash

set -Eeuo pipefail;

#################################################

AUTOOPS_LOG="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/autoops.log"

function log_step() {
	echo "🔷 [autoops] $*"
}

function run_best_effort() {
	local exit_code=0
	"$@" || exit_code=$?
	if (( exit_code != 0 )); then
		echo "⚠️  [autoops] (best effort) \"$*\" failed with exit code ${exit_code}, continuing..."
	fi
}

trap 'echo "❌ [autoops] line ${LINENO}: \"${BASH_COMMAND}\" failed with exit code $?" >&2' ERR
trap 'echo "🔷 [autoops] exited with code $?"' EXIT

#################################################

log_step "mise install..."
mise install

log_step "pnpm i (pre-operation, best effort)..."
run_best_effort pnpm i 2>/dev/null

#################################################

log_step "running the operation, logging to ${AUTOOPS_LOG}..."
pushd ./S-skus/@infinite-monorepo/70-operation--apply > /dev/null
## critical to be able to reach npm registry in some cases
export NODE_USE_ENV_PROXY=1
node module/##sandbox/index.ts 2>&1 | tee "$AUTOOPS_LOG"
popd > /dev/null

#################################################

log_step "pnpm i (post-operation, best effort)..."
run_best_effort pnpm i 2>/dev/null

log_step "oxfmt (best effort)..."
run_best_effort pnpm exec oxfmt

log_step "pnpm i (post-operation, final)..."
pnpm i

log_step "pnpm outdated..."
## exits non-zero when some deps are outdated = expected
{ pnpm outdated || true; } 2>/dev/null

log_step "all done ✅"
