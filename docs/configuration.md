# Skills & Configuration Reference (`dsh-research-skills`)

## Plugin Configuration

| Key | Type | Default | Description |
|---|---|---|---|
| `enabled` | `boolean` | `true` | Set to `false` to skip registering all seven skills. |

## Registered SOP Skills (7)

| Skill | Use Case | Expected Deliverable |
|---|---|---|
| `literature-review` | Literature review, related work, or evidence mapping | Sufficiency report + sealed REP report |
| `citation-audit` | Reference list authenticity, metadata, and retraction checks | Per-reference verdict + export |
| `claim-evidence-audit` | Verifying manuscript claims against cited evidence | Claim → evidence → verdict trail |
| `manuscript-preflight` | Pre-submission structural and consistency audit | Findings by check + explicit "not checked" list |
| `reviewer-response` | Drafting and verifying point-by-point rebuttal letters | Coverage table + response letter |
| `reproducibility-audit` | Checking code, environment, data, and drift reproducibility | Artifact manifest + drift verdict |
| `data-management-plan` | Preparing DMP, ethics, or data-availability statements | Completed sections + open questions |

## Registration Contract

- All `skills/<name>/SKILL.md` files are parsed and validated atomically on plugin apply.
- A malformed frontmatter or missing body fails the entire registration rather than silently skipping a skill.
- Zero tools, zero local storage, and zero network calls; referenced tools live in their respective research plugins.
