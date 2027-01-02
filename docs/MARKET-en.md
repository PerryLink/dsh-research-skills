# Research SOP Skills (`dsh-research-skills`)

> Seven structured research SOP skills for DeepSeek Harness — every workflow concludes in a REP evidence record or an explicit verdict rather than ungrounded prose.

## Who It Is For

- **Literature synthesis & evidence mapping**: Run `literature-review` to structure discovery, screening, and sufficiency reporting.
- **Pre-submission & reference auditing**: Run `citation-audit`, `claim-evidence-audit`, and `manuscript-preflight` to enforce tool-backed verification with an explicit "not checked" list.
- **Peer review & reproducibility**: Run `reviewer-response`, `reproducibility-audit`, and `data-management-plan` to produce coverage tables, artifact manifests, and structured DMP sections.

## Key Capabilities

- **7 atomically registered skills**: `literature-review`, `citation-audit`, `claim-evidence-audit`, `manuscript-preflight`, `reviewer-response`, `reproducibility-audit`, and `data-management-plan`.
- **Zero runtime side effects**: Pure `SKILL.md` definitions with zero runtime dependencies, zero network access, and zero workspace writes.
- **Graceful degradation**: When companion tool plugins are absent, skills require recording those checks as "not checked" instead of fabricating results.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-research-skills
```

Pair with `dsh-research-pack` or individual companion plugins (`dsh-cite-verify`, `dsh-retraction-watch`, `dsh-response-letter`, `dsh-research-report`).

## Security & Compatibility

- Reads only the seven bundled `SKILL.md` files inside the installed package during startup.
- Atomic all-or-nothing validation prevents partial skill packs from loading.
- Compatible with DSH `>=0.4.0-rc.1 <0.5.0-0` and Node `^24.22.3 || >=26.13.1`; Apache-2.0 license.
