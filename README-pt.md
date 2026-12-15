<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-skills-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-skills/main/docs/assets/dsh-research-skills-hero-en-light.webp" width="100%" alt="dsh-research-skills: três dos sete skills SOP — literature-review termina em um relatório de suficiência, citation-audit em um veredicto por referência, manuscript-preflight em achados mais uma lista do que não foi checado — com os sete diretórios de skills, os fatos de registro de apply() e o limite de sem ferramentas e sem rede à direita">
</picture>

# dsh-research-skills

**Sete skills SOP de pesquisa para o DeepSeek Harness — cada um termina em um registro ou em um veredicto explícito, nunca apenas em prosa.**

*Revisão de literatura · auditoria de citações · auditoria de afirmações/evidências · preflight de manuscrito · resposta a revisores · auditoria de reprodutibilidade · plano de gestão de dados. O plugin registra os corpos dos skills; as ferramentas continuam em seus próprios pacotes.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)

<sub>Compatibilidade de host: DeepSeek Harness `dsh-v0.3.0-rc.1` (verificado em 2026-12-12).</sub>

</div>

---

## Skills

| Skill | Quando usar | Termina em |
|---|---|---|
| `literature-review` | pede-se uma revisão / related work / mapa de evidências | relatório de suficiência + relatório selado |
| `citation-audit` | uma lista de referências precisa ser real, correta e não retratada | veredicto por referência + exportação |
| `claim-evidence-audit` | afirmações precisam ser checadas contra suas evidências | trilha claim → evidência → veredicto |
| `manuscript-preflight` | o usuário está prestes a submeter | achados por checagem + lista de "não checado" |
| `reviewer-response` | comentários de revisores exigem uma carta ponto a ponto | tabela de cobertura + carta de resposta |
| `reproducibility-audit` | "alguém consegue reproduzir isto?" | manifesto de artefatos + veredicto de drift |
| `data-management-plan` | um DMP / ética / declaração de disponibilidade de dados é exigido | seções preenchidas + questões em aberto |

Cada `SKILL.md` nomeia as ferramentas concretas (`lit_search`, `cite_verify`, `claim_check`, `research_trail`, `repro_audit`, `dmp`, …), a ordem de chamada e o que nunca pode ser afirmado.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-skills-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-skills/main/docs/assets/dsh-research-skills-flow-v5-light.svg" width="100%" alt="dsh-research-skills estrutura: cada skills/<name>/SKILL.md ordenado é lido, seu frontmatter YAML e seu corpo são analisados e validados, e então cada um é registrado via ctx.skills.register para que o catálogo de skills da sessão contenha os sete; os campos analisados e a costura de registro aparecem à direita, e o gate do pacote mantém honestos a lista de arquivos publicados e o conjunto vazio de dependências de runtime">
</picture>

*Estrutura: carregar → analisar → registrar; os sete corpos `SKILL.md` são o plugin inteiro, e as ferramentas que eles nomeiam vivem em outros pacotes. Os rótulos de token dentro do diagrama são os nomes reais da API e dos campos, então a mesma imagem serve aos cinco idiomas.*

## Instalação

```sh
dsh plugin --profile <name> add dsh-research-skills
dsh --profile <name> --dump-config | grep dsh-research-skills
```

Os skills aparecem no catálogo de skills da sessão; as ferramentas que eles referenciam são pacotes separados (instale o research suite para o conjunto completo).

## O que ele não faz

- **Sem ferramentas, sem armazenamento, sem rede.** Ele só chama `ctx.skills.register`.
- **Sem instruções ocultas.** Cada corpo é um `SKILL.md` simples dentro deste pacote.
- **Sem regras específicas de periódico.** Os skills de checklist dizem quais itens iniciais da diretriz cobrem e quais não cobrem.
- **Sem registro parcial.** Um `SKILL.md` malformado faz todo o apply falhar em vez de ignorar esse skill em silêncio; corrija o arquivo e recarregue.

## Compatibilidade

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.1` (verificado em 2026-12-12); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; as faixas de peers DSH estão em `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` |
| Dependências de runtime | **zero** |

## Desenvolvimento

![dsh-research-skills suíte de testes e gates do pacote: uma mockup ilustrativo (saída real renderizada) dos 3 testes — os sete arquivos SKILL.md carregam, frontmatter malformado é rejeitado, os sete skills se registram via ctx.skills e enabled: false não registra nenhum — seguida da saída dos gates do pacote e do lockfile](https://raw.githubusercontent.com/PerryLink/dsh-research-skills/main/docs/assets/dsh-research-skills-demo.gif)

*Animado: a saída real de `pnpm test`, `pnpm run verify:package` e `pnpm run check:lockfile` em 2026-11-21 (3 testes em 1 arquivo; o plugin não tem CLI, então sua própria suíte e os gates do pacote são a execução). A marca de aprovação é omitida porque a fonte do terminal não tem esse glifo; os nomes de arquivo, as contagens e as linhas dos gates são literais.*

**Captura real da interface web do DSH** (2026-12-13, DSH 0.3.0-rc.1): a página de detalhes do plugin em Plugins → Installed após instalar este pacote num `DSH_HOME` isolado com `dsh plugin --profile web add` e servi-lo com `dsh web` — o nome Research Skills, o selo v0.1.9, o id de pacote dsh-research-skills, a descrição, o interruptor de ativação e o estado dos componentes `1 total · 1 running`.

![dsh-research-skills captura real da interface web do DSH: a página de detalhes do plugin em Plugins → Installed com o nome Research Skills, o selo v0.1.9 e o estado dos componentes 1 total · 1 running](https://raw.githubusercontent.com/PerryLink/dsh-research-skills/main/docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

*Esta imagem é uma captura real da interface web do DSH, não um render; as imagens anteriores continuam mockups ilustrativos.*

```sh
pnpm install
pnpm run check:lockfile
pnpm typecheck
pnpm test
pnpm build
pnpm verify:package
```

O lockfile é commitado exatamente como `pnpm install --lockfile-only` o escreve (dois documentos: o documento do gerenciador de pacotes do pnpm e depois o documento do projeto), então um install local não o reescreve. `pnpm run check:lockfile` falha quando o lockfile se desvia de `package.json` ou perde essa forma.

## Licença

Apache-2.0. Ver [LICENSE](LICENSE).

## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
