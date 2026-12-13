# Changelog

## [Unreleased]

### Fixed

- Docs: the compatibility table (Chinese and English) named the retired peer line `dsh-v0.2.3-alpha.1` and omitted the third `engines.dsh` clause that `package.json` declares; it now names the `dsh-v0.3.0-rc.1` line the header already verified on 2026-12-12 and spells out the full `>=0.2.1-0 <0.3.0 || >=0.2.2-0 <0.3.0 || >=0.2.3-0 <0.3.0-0` range. The Chinese, Spanish, Portuguese and Hindi host-compatibility sub-lines also carried a stale `2026-11-18` verification stamp and now match the header. No code change.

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
