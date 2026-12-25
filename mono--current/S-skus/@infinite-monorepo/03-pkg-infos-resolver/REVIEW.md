# Review — @infinite-monorepo/pkg-infos-resolver

Purpose: fetches and caches npm package metadata (`package.json`, including auto-discovery of the matching `@types/*`
package) to support version/typings resolution for other `@infinite-monorepo` tooling; exposes a stateful
`PkgInfosResolver` class wrapping an internal immutable-reducer state module.

## Findings

- **G9-P03-05 (Minor)** — Silent behavioral inconsistency in error handling: in `processꓽresolved_pending_async`
  (`reducers.ts:26-35`), a `"rejected"` pending promise is only swallowed (logged) when
  `ip._auto && reason.name === "PackageNotFoundError"`; any other rejection is rethrown, which will crash the whole
  reduce loop (and thus `ೱall_pending_loaded()`), losing all other already-resolved entries in the same batch since
  `state` reassignment happens via `.reduce` and the throw escapes before the final `{...state, ↆpackageᐧjson_fetches}`
  is returned. Worth confirming this fail-fast behavior is intentional; if a caller awaits several packages and one
  non-auto fetch fails, all progress for that tick is discarded (though already-committed prior calls persist since
  state is reassigned per-iteration... actually no: the throw happens mid-`reduce`, so the local `state` produced for
  earlier iterations in _this_ call is lost too, since it only returns at the end). Should be double-checked against
  caller expectations (`ೱall_pending_loaded` in `index.ts`).

- **R1 (Minor, low priority)** — A single, possibly transient "latest" pointer silently caps the selected version.
  Without a `version_specifier`, `pickꓽversion` (`retrieve--from-registries.ts`) uses the range `<=${version_latest}`,
  where `version_latest` comes from ONE source: deps.dev `isDefault`, or npm `dist-tags.latest` on fallback. If that
  pointer is briefly wrong or stale (ex. mid-ingestion during a burst of releases), the resolver picks an old major with
  no warning.
  - Observed incident: a run on 2026-12-23 ~02:06Z wrote `openai: ^5` (resolved 5.23.2, the very last release before
    6.0.0) instead of `^7`. A re-run hours later correctly gave `^7` (7.80.0). The code was unchanged and not in local
    mode, and openai was publishing heavily then (7.82.0 at 00:50Z, 7.82.1 at 03:12Z). Most likely the latest pointer
    read 5.23.2 at that moment. That's an inference: neither source keeps tag history.
  - Possible cheap mitigation: if `version_latest` is well below the highest stable, non-deprecated version that passes
    the age filter, distrust it and fall back to the npm packument (or at least warn).

- **R2 (Minor, low priority, out of this package)** — No guard against catalog downgrades. The apply step
  (`70-operation--apply`, `"present--containing"` with `SSoT = true`) never reads the current catalog, so a
  major-version regression (like the R1 incident) goes through silently and only shows up in the git diff.
  - Possible mitigation: compare the new catalog with the existing `pnpm-workspace.yaml` and warn when a range goes down
    without a matching `declareꓽversion_override`.
