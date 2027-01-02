# Changelog

## [Unreleased]

## [0.1.18] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.17] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.16] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.15] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.14] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.13] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.1.12] - 2026-12-18

### Changed

- Compatibility: declare DeepSeek Harness `0.3.0-rc.4` support in `engines.dsh` (append `>=0.3.0-0 <0.4.0-0`; existing clauses kept) and refresh the five-language README verification stamps and compatibility rows to `dsh-v0.3.0-rc.4` / 2026-12-18.
- Docs: normalize the host-compatibility sentence in `README-es.md` / `README-pt.md` / `README-hi.md` to the standard stamp line and remove the duplicate `<sub>` host-compat lines from `README-zh.md` / `README-es.md` / `README-pt.md` / `README-hi.md`.
- Toolchain: align devDependencies and `minimumReleaseAgeExclude` to Cordis 4.2.1 / Schemastery 3.20.1; refresh `pnpm-lock.yaml`.
- Version 0.1.12 (`src/version.ts`; rebuilt `lib/`).

## [0.1.11] - 2026-12-15

### Fixed

- Docs: document fail-fast skill loading (one malformed SKILL.md fails the whole apply; no partial registration) in all five READMEs. No code/API change.

## [0.1.10] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.
- Docs: the five-language compatibility rows now name the DSH `dsh-v0.3.0-rc.1` line and the current `engines.dsh` range matching `package.json`; stale verification stamps were refreshed. No code change.

## [0.1.9] - 2026-12-13

### Changed

- Images: add a **real DSH Web UI screenshot** of the installed plugin — the Plugins → Installed detail page captured from an isolated `DSH_HOME` (`dsh plugin --profile web add`, then `dsh web`), showing the name Research Skills, the v0.1.9 badge and the `1 total · 1 running` component status. All five READMEs link `docs/assets/dsh-research-skills-plugins-card-2026-12-13.png`; the existing test-run image keeps its illustrative-mockup label. `capture.json` and `screenshots.json` record the real capture (command, selectors, assertions, SHA-256). No code/API change.

## [0.1.8] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.7] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.6] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.5] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.4] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.3] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.0] - 2026-11-10

### Added

- Seven research SOP skills: literature-review, citation-audit,
  claim-evidence-audit, manuscript-preflight, reviewer-response,
  reproducibility-audit and data-management-plan.
- `ctx.skills.register` at mount; YAML frontmatter parsing; no tools, storage or
  network.
