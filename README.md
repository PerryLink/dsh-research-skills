# dsh-research-skills

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

**Seven research SOP skills for DeepSeek Harness — each one ends in a record or an explicit verdict, never prose alone.**

![dsh-research-skills registered in the DeepSeek Harness Web UI](docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,142**（2026-11-10 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-10:2026-12-21/dsh-research-skills)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### Try This First

> Run a `citation-audit` on `./paper.md` and report per-reference verdicts.

## Overview

`dsh-research-skills` registers seven structured standard-operating-procedure (SOP) skills into DeepSeek Harness via `ctx.skills.register`: `literature-review`, `citation-audit`, `claim-evidence-audit`, `manuscript-preflight`, `reviewer-response`, `reproducibility-audit`, and `data-management-plan`. Each skill instructs the agent on the exact sequence of companion research tools to call, the required terminal artifact (such as a sufficiency report, per-reference verdict, coverage table, or artifact manifest), and the claims it must refuse to make without tool-backed evidence. The plugin ships pure `SKILL.md` definitions with zero runtime dependencies, zero network access, and zero local state.

## Quick Start

Install the package in your DeepSeek Harness workspace:

```bash
dsh plugin --profile <name> add dsh-research-skills
```

Enable the plugin in your DSH configuration (enabled by default):

```yaml
plugins:
  "dsh-research-skills":
    enabled: true
```

Once loaded, try a first prompt in chat (for example: `Run a citation-audit on ./paper.md and report per-reference verdicts`) so the host matches the corresponding `SKILL.md` procedure.

> **Before you start**: This is a **skill-only plugin (CLI-installed; showing `not-bundle` in Desktop GUI is expected)**. Pair it with `dsh-research-pack` so the underlying verification tools (`cite_verify`, `claim_check`, `repro_audit`, etc.) are available; missing tools are explicitly reported as not checked.

## Core Capabilities

- **Literature review SOP (`literature-review`)**: Guides literature discovery, screening, and synthesis so every review ends in a sufficiency report and sealed audit trail.
- **Citation audit SOP (`citation-audit`)**: Enforces real DOI/metadata resolution and retraction checks so every reference receives an explicit per-reference verdict and export.
- **Claim-evidence audit SOP (`claim-evidence-audit`)**: Chains claim extraction to anchored evidence spans so every assertion carries a claim-to-evidence verdict trail.
- **Manuscript preflight SOP (`manuscript-preflight`)**: Orchestrates pre-submission checks and requires an explicit "not checked" list alongside every finding.
- **Reviewer response SOP (`reviewer-response`)**: Structures point-by-point rebuttal drafting into a numbered coverage table and complete response letter.
- **Reproducibility & DMP SOPs (`reproducibility-audit`, `data-management-plan`)**: Directs artifact manifest verification for reproducibility checks and structured section drafting with open questions for data-management plans.

## How It Works

![dsh-research-skills atomic registration workflow](docs/assets/dsh-research-skills-flow-v5-light.svg)

During plugin startup, `apply()` reads all seven `skills/<name>/SKILL.md` files from disk and registers them atomically with `ctx.skills.register`. Validation is all-or-nothing: if any `SKILL.md` file is missing or malformed, the entire `apply()` call fails cleanly rather than registering a partial skill set. The plugin does not register tools of its own; each `SKILL.md` references concrete tools provided by companion research plugins (`lit_search`, `cite_verify`, `claim_check`, `research_trail`, `repro_audit`, `dmp`, and others).

## Commands, Tools & UI

`dsh-research-skills` registers **7 skills** and **0 tools**:

| Skill | Trigger Scenario | Required Terminal Output |
|---|---|---|
| `literature-review` | Review, related work, or evidence map | Sufficiency report + sealed report |
| `citation-audit` | Reference list verification and retraction check | Per-reference verdict + export |
| `claim-evidence-audit` | Checking manuscript claims against evidence | Claim → evidence → verdict trail |
| `manuscript-preflight` | Pre-submission manuscript verification | Findings by check + "not checked" list |
| `reviewer-response` | Point-by-point peer-review rebuttal | Coverage table + response letter |
| `reproducibility-audit` | Code/data reproducibility review | Artifact manifest + drift verdict |
| `data-management-plan` | DMP, ethics, or data-availability statement | Completed sections + open questions |

## Configuration

The plugin exposes a single boolean toggle (`enabled`, default `true`). See [docs/configuration.md](docs/configuration.md) for the complete schema and registration details.

## Security Boundaries, Permissions & Known Limitations

- **Zero runtime side effects**: The plugin performs no network requests, writes no files, creates no workspace storage, and executes no shell commands.
- **Read-only skill loading**: Startup only reads the seven bundled `SKILL.md` files inside the installed package directory.
- **Companion tools required for execution**: Skills describe tool-calling sequences (`lit_search`, `cite_verify`, `claim_check`, etc.) but do not bundle those tools; if a companion plugin is not installed, the skill instructs the agent to record that check in the "not checked" list rather than fabricating results.
- **Atomic registration**: A corrupted or missing `SKILL.md` aborts the entire plugin load so no half-registered skill set enters the host.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer dependencies**: `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Runtime dependencies**: None (zero dependencies)

## Extensions & Advanced Usage

- **Composable with any subset of research plugins**: Install only the companion plugins you need (such as `dsh-cite-verify`, `dsh-retraction-watch`, `dsh-statcheck`, or `dsh-response-letter`); the SOPs degrade gracefully by listing unavailable checks explicitly.
- **Workspace policy alignment**: Pair with `dsh-research-report` to seal outputs produced under each SOP into an auditable session trail.

## FAQ

**Does `dsh-research-skills` install the underlying research tools automatically?**
No. It only registers the seven `SKILL.md` SOP definitions. Install the companion tool plugins you want to run alongside it.

**Why does `apply()` fail completely if one `SKILL.md` is malformed?**
Atomic registration prevents partial or inconsistent workflow packs from silently loading into a research environment.

**Does this plugin send any manuscript text over the network?**
No. It has zero network code and zero runtime dependencies; network access only occurs in companion tools that explicitly require it.

## Ecosystem & Interoperability

`dsh-research-skills` serves as the workflow orchestration layer across the PerryLink research plugin suite, referencing tools from `dsh-lit-search`, `dsh-cite-verify`, `dsh-retraction-watch`, `dsh-claim-verify`, `dsh-statcheck`, `dsh-response-letter`, `dsh-research-report`, and related packages. Browse the full catalog in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm run build
```

Licensed under the [Apache-2.0](LICENSE) license.

<!-- automd:footer -->
<!-- /automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
