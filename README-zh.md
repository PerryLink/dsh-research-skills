# dsh-research-skills

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README-en.md) | 简体中文

**面向 DeepSeek Harness 的 7 套科研标准作业程序（SOP）技能包——每条流程都必须落盘为记录或明确判定，绝不以空泛散文收尾。**

![dsh-research-skills 在 DeepSeek Harness Web UI 中的插件卡片截图](docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · 零运行时依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,142**（2026-11-10 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-10:2026-12-21/dsh-research-skills)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-research-skills` 通过 `ctx.skills.register` 向 DeepSeek Harness 注册 7 套科研标准作业程序（SOP）技能：`literature-review`、`citation-audit`、`claim-evidence-audit`、`manuscript-preflight`、`reviewer-response`、`reproducibility-audit` 与 `data-management-plan`。每份 `SKILL.md` 明确规定配套科研工具的调用顺序、必须交付的终态产物（如充分性报告、逐条引用判定、覆盖率表或产物清单）以及无工具证据时禁止做出的断言。插件仅包含纯 `SKILL.md` 规范，零运行时依赖、零网络访问、零本地状态写入。

## 快速上手

在 DeepSeek Harness 工作区中安装插件：

```bash
dsh plugin --profile <name> add dsh-research-skills
```

在 DSH 配置文件中启用插件（默认开启）：

```yaml
plugins:
  "dsh-research-skills":
    enabled: true
```

加载完成后，在对话中直接试一句（例如：`用 citation-audit 核查 ./paper.md 的所有参考文献并输出逐条判定`），宿主会自动匹配并加载对应的 `SKILL.md` 工作流。

> **使用前注意**：本插件为**纯技能包（CLI 安装，Desktop GUI 列表显示 `not-bundle` 属正常现象）**。建议配合 `dsh-research-pack` 安装以提供底层核验工具（`cite_verify`、`claim_check`、`repro_audit` 等）；未安装的底层工具会在报告中明确列为“未检查项”。

## 核心能力

- **文献综述 SOP（`literature-review`）**：规范检索、筛选与综合步骤，要求最终产出充分性报告与封存记录。
- **引用核查 SOP（`citation-audit`）**：强制执行真实 DOI/元数据核验与撤稿检查，逐条输出引用判定及导出结果。
- **论点证据审计 SOP（`claim-evidence-audit`）**：串联论点提取与锚定证据片段，形成可追溯的“论点→证据→判定”链路。
- **投稿前体检 SOP（`manuscript-preflight`）**：按检查项汇总发现，并强制列出“未检查项”清单，防止隐性遗漏。
- **审稿回复 SOP（`reviewer-response`）**：将逐条审稿意见整理为编号覆盖表与完整回复信。
- **可复现性与数据管理 SOP（`reproducibility-audit`、`data-management-plan`）**：分别约束产物清单/漂移判定与 DMP 章节草拟及待决问题清单。

## 工作原理

![dsh-research-skills 原子注册流程图](docs/assets/dsh-research-skills-flow-v5-light.svg)

插件启动时，`apply()` 从包内读取全部 7 份 `skills/<name>/SKILL.md` 并通过 `ctx.skills.register` 原子注册。加载采用全有或全无策略：只要任意一份 `SKILL.md` 缺失或格式非法，整个 `apply()` 会干净失败，避免向宿主注入残缺技能集。本插件不注册任何工具，具体执行由各配套科研插件提供的工具（如 `lit_search`、`cite_verify`、`claim_check`、`research_trail`、`repro_audit`、`dmp` 等）完成。

## 命令、工具与界面

`dsh-research-skills` 注册 **7 项技能**，不额外注册工具：

| 技能名称 | 适用场景 | 终态交付物 |
|---|---|---|
| `literature-review` | 文献综述、相关工作或证据图谱 | 充分性报告 + 封存报告 |
| `citation-audit` | 参考文献真实性、准确性与撤稿核查 | 逐条引用判定 + 导出文件 |
| `claim-evidence-audit` | 核对稿件论点与支撑证据 | 论点 → 证据 → 判定链路 |
| `manuscript-preflight` | 稿件投稿前综合自检 | 分类问题清单 +“未检查项”清单 |
| `reviewer-response` | 逐条回复同行评审意见 | 覆盖率表 + 回复信 |
| `reproducibility-audit` | 核查代码与数据可复现性 | 产物清单 + 漂移判定 |
| `data-management-plan` | 编写 DMP、伦理或数据可用性声明 | 已完成章节 + 待决问题 |

## 配置

插件仅暴露 `enabled` 单一布尔开关（默认 `true`）。完整配置说明请参阅 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **零运行时副作用**：不发起网络请求、不写入工作区文件、不建立本地持久化目录、不调用外部命令。
- **只读包内文件**：启动阶段仅读取已安装包目录下的 7 份 `SKILL.md`。
- **依赖配套工具执行**：本插件只提供 SOP 编排规范；若某项配套工具未安装，技能会要求代理将其明确写入“未检查项”清单，而非凭空补造结论。
- **原子化校验**：单份 `SKILL.md` 损坏即中止整包加载，防止不完整的规范集进入生产会话。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**：`>=24.9.0 <25 || >=26.13.1`
- **对等依赖**：`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`
- **运行时依赖**：无（零依赖）

## 扩展与进阶

- **按需组合配套插件**：可仅安装工作流所需的工具包（如 `dsh-cite-verify`、`dsh-retraction-watch`、`dsh-statcheck`、`dsh-response-letter`），缺失工具的检查项会自动降级为显式未检记录。
- **与审计链路联动**：搭配 `dsh-research-report` 可将每条 SOP 产出的结论封存为可核验的研究审计记录。

## FAQ

**安装 `dsh-research-skills` 会自动安装底层科研工具吗？**
不会。本插件仅注册 7 份 `SKILL.md` 规范，具体工具请按需安装对应的独立插件。

**为什么只要有一份 `SKILL.md` 异常就会导致整个插件加载失败？**
原子注册用于避免残缺的科研流程静默生效，确保研究会话始终运行在完整规范之上。

**插件会将稿件内容发送到外部网络吗？**
不会。本插件零依赖、零网络代码；只有明确需要联网的配套工具（如撤稿或元数据查询插件）才会按其自身边界发起请求。

## 生态与互操作

`dsh-research-skills` 作为 PerryLink 科研插件套件的流程编排层，与 `dsh-lit-search`、`dsh-cite-verify`、`dsh-retraction-watch`、`dsh-claim-verify`、`dsh-statcheck`、`dsh-response-letter`、`dsh-research-report` 等插件协同工作。完整插件家族目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm run build
```

基于 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
