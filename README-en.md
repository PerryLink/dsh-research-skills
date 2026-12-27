# dsh-research-skills

[![npm version](https://img.shields.io/npm/v/dsh-research-skills?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-research-skills)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-research-skills?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-research-skills?ref=badge)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

**Seven research SOP skills for DeepSeek Harness: literature review, citation audit, claim and evidence audit, manuscript preflight, reviewer response, reproducibility audit, and data-management planning, each concluding in a REP record or explicit verdict.**

<!-- automd:compat -->
> Compatibility: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0`
<!-- /automd:compat -->

> Community plugin maintained by PerryLink (not affiliated with DeepSeek).

## Quick Start

1. Install in your DSH profile:

```bash
dsh plugin --profile <name> add dsh-research-skills
```

2. Verify the plugin is mounted:

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A4 'perrylink-research-skills'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'perrylink-research-skills' -Context 0,4
```

3. Uninstall anytime:

```bash
dsh plugin --profile <name> remove dsh-research-skills
```

### Try this first after install

> Use dsh-research-skills to run a quick dry-run check on my current workspace and summarize the results.

### Install from DSH Desktop Marketplace

Browse all PerryLink plugins inside DSH Desktop: **Marketplace -> Sources -> Add Source -> paste** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **-> Select**. Installation still goes through npm identity verification and your confirmation.

## Tools & Capabilities

| Tool | Permission / Risk | Purpose |
| --- | --- | --- |
| `literature-review` | Review, related work, or evidence map | Sufficiency report + sealed report |
| `citation-audit` | Reference list verification and retraction check | Per-reference verdict + export |
| `claim-evidence-audit` | Checking manuscript claims against evidence | Claim → evidence → verdict trail |
| `manuscript-preflight` | Pre-submission manuscript verification | Findings by check + "not checked" list |
| `reviewer-response` | Point-by-point peer-review rebuttal | Coverage table + response letter |
| `reproducibility-audit` | Code/data reproducibility review | Artifact manifest + drift verdict |
| `data-management-plan` | DMP, ethics, or data-availability statement | Completed sections + open questions |

## Permissions & Security Boundary

- **Declared Capabilities**: `tools:register`
- **Local-First Execution**: Runs inside your local DeepSeek Harness runtime with zero telemetry sent to PerryLink.
- **Compatibility**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `>=24.9.0 <25 || >=26.13.1`.

## Development & License

```bash
pnpm install
pnpm test
```

Released under the Apache-2.0 License.

## DSH Compatibility

- Verified compatible with **DeepSeek Harness `0.4.0-rc.1`** (Cordis 4.x lifecycle & plugin contract, `engines.dsh`: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`).
