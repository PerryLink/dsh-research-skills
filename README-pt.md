# dsh-research-skills

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Sete habilidades SOP de pesquisa para DeepSeek Harness — cada uma termina em um registro ou um veredito explícito, nunca apenas em prosa.**

![dsh-research-skills registered in the DeepSeek Harness Web UI](docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **4,142** (2026-11-10 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-10:2026-12-21/dsh-research-skills); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-research-skills` registra sete habilidades estruturadas de procedimento operacional padrão (SOP) no DeepSeek Harness via `ctx.skills.register`: `literature-review`, `citation-audit`, `claim-evidence-audit`, `manuscript-preflight`, `reviewer-response`, `reproducibility-audit` e `data-management-plan`. Cada habilidade instrui o agente sobre a sequência exata de ferramentas de pesquisa complementares a chamar, o artefato terminal exigido (como um relatório de suficiência, veredito por referência, tabela de cobertura ou manifesto de artefatos) e as afirmações que deve recusar fazer sem evidência respaldada por ferramentas. O plugin distribui definições puras `SKILL.md` com zero dependências de execução, zero acesso à rede e zero estado local.

## Início rápido

Instale o pacote no seu espaço de trabalho DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-research-skills
```

Habilite o plugin na sua configuração do DSH (habilitado por padrão):

```yaml
plugins:
  "dsh-research-skills":
    enabled: true
```

Uma vez carregado, invoque qualquer um dos sete fluxos naturalmente no chat (por exemplo, pedindo uma auditoria de citações, revisão pré-submissão de manuscrito ou resposta ponto a ponto a revisores) para que o host associe o procedimento `SKILL.md` correspondente.

## Recursos principais

- **SOP de revisão de literatura (`literature-review`)**: Orienta descoberta, triagem e síntese bibliográfica para que toda revisão termine em um relatório de suficiência e trilha de auditoria selada.
- **SOP de auditoria de citações (`citation-audit`)**: Impõe resolução real de DOI/metadados e verificações de retratação para que cada referência receba um veredito explícito por referência e uma exportação.
- **SOP de auditoria afirmação-evidência (`claim-evidence-audit`)**: Encadeia extração de afirmações a trechos de evidência ancorados para que toda asserção carregue uma trilha de veredito afirmação-para-evidência.
- **SOP de pré-verificação de manuscrito (`manuscript-preflight`)**: Orquestra verificações pré-submissão e exige uma lista explícita de "não verificado" ao lado de cada achado.
- **SOP de resposta a revisores (`reviewer-response`)**: Estrutura a redação ponto a ponto de réplicas em uma tabela numerada de cobertura e carta de resposta completa.
- **SOPs de reprodutibilidade e DMP (`reproducibility-audit`, `data-management-plan`)**: Direciona verificação de manifestos de artefatos para checagens de reprodutibilidade e redação estruturada por seções com questões em aberto para planos de gestão de dados.

## Como funciona

![dsh-research-skills atomic registration workflow](docs/assets/dsh-research-skills-flow-v5-light.svg)

Durante a inicialização do plugin, `apply()` lê todos os sete arquivos `skills/<name>/SKILL.md` do disco e os registra atomicamente com `ctx.skills.register`. A validação é tudo-ou-nada: se qualquer arquivo `SKILL.md` estiver ausente ou malformado, toda a chamada `apply()` falha de forma limpa em vez de registrar um conjunto parcial de habilidades. O plugin não registra ferramentas próprias; cada `SKILL.md` referencia ferramentas concretas fornecidas por plugins de pesquisa complementares (`lit_search`, `cite_verify`, `claim_check`, `research_trail`, `repro_audit`, `dmp` e outros).

## Comandos, ferramentas e interface

`dsh-research-skills` registra **7 habilidades** e **0 ferramentas**:

| Habilidade | Cenário de ativação | Saída terminal obrigatória |
|---|---|---|
| `literature-review` | Revisão, trabalho relacionado ou mapa de evidências | Relatório de suficiência + relatório selado |
| `citation-audit` | Verificação de lista de referências e checagem de retratação | Veredito por referência + exportação |
| `claim-evidence-audit` | Verificação de afirmações do manuscrito contra evidências | Trilha afirmação → evidência → veredito |
| `manuscript-preflight` | Verificação pré-submissão de manuscrito | Achados por verificação + lista "não verificado" |
| `reviewer-response` | Réplica ponto a ponto de revisão por pares | Tabela de cobertura + carta de resposta |
| `reproducibility-audit` | Revisão de reprodutibilidade de código/dados | Manifesto de artefatos + veredito de deriva |
| `data-management-plan` | DMP, ética ou declaração de disponibilidade de dados | Seções concluídas + questões em aberto |

## Configuração

O plugin expõe um único alternador booleano (`enabled`, padrão `true`). Consulte [docs/configuration.md](docs/configuration.md) para o esquema completo e detalhes de registro.

## Limites de segurança, permissões e limitações conhecidas

- **Zero efeitos colaterais em execução**: O plugin não faz requisições de rede, não grava arquivos, não cria armazenamento no espaço de trabalho e não executa comandos de shell.
- **Carregamento de habilidades somente leitura**: A inicialização lê apenas os sete arquivos `SKILL.md` empacotados dentro do diretório do pacote instalado.
- **Ferramentas complementares necessárias para execução**: As habilidades descrevem sequências de chamadas de ferramentas (`lit_search`, `cite_verify`, `claim_check`, etc.), mas não empacotam essas ferramentas; se um plugin complementar não estiver instalado, a habilidade instrui o agente a registrar essa verificação na lista "não verificado" em vez de fabricar resultados.
- **Registro atômico**: Um `SKILL.md` corrompido ou ausente aborta todo o carregamento do plugin para que nenhum conjunto parcialmente registrado entre no host.

## Compatibilidade

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Dependências peer**: `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Dependências de execução**: Nenhuma (zero dependências)

## Extensões e uso avançado

- **Componível com qualquer subconjunto de plugins de pesquisa**: Instale apenas os plugins complementares necessários (como `dsh-cite-verify`, `dsh-retraction-watch`, `dsh-statcheck` ou `dsh-response-letter`); os SOPs degradam graciosamente listando explicitamente as verificações indisponíveis.
- **Alinhamento com política de espaço de trabalho**: Combine com `dsh-research-report` para selar saídas produzidas sob cada SOP em uma trilha de sessão auditável.

## Perguntas frequentes

**O `dsh-research-skills` instala automaticamente as ferramentas de pesquisa subjacentes?**
Não. Ele apenas registra as sete definições SOP `SKILL.md`. Instale os plugins de ferramentas complementares que deseja executar ao lado dele.

**Por que `apply()` falha completamente se um `SKILL.md` estiver malformado?**
O registro atômico evita que pacotes de fluxo de trabalho parciais ou inconsistentes sejam carregados silenciosamente em um ambiente de pesquisa.

**Este plugin envia algum texto de manuscrito pela rede?**
Não. Ele tem zero código de rede e zero dependências de execução; o acesso à rede ocorre apenas em ferramentas complementares que o exigem explicitamente.

## Ecossistema e interoperabilidade

`dsh-research-skills` atua como a camada de orquestração de fluxos de trabalho em toda a suíte de plugins de pesquisa PerryLink, referenciando ferramentas de `dsh-lit-search`, `dsh-cite-verify`, `dsh-retraction-watch`, `dsh-claim-verify`, `dsh-statcheck`, `dsh-response-letter`, `dsh-research-report` e pacotes relacionados. Navegue pelo catálogo completo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm test
pnpm run build
```

Licenciado sob a licença [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
