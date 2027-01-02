# 科研 SOP 技能（`dsh-research-skills`）

> 面向 DeepSeek Harness 的七个结构化科研标准作业程序（SOP）技能——每条流程都以 REP 证据记录或明确核验结论收尾，杜绝无依据的口头断言。

## 适用人群与场景

- **文献综述与证据图谱**：使用 `literature-review` 串联检索、筛选与充分性报告。
- **投稿前核查与引文审计**：使用 `citation-audit`、`claim-evidence-audit`、`manuscript-preflight` 对参考列表、论点证据与投稿清单逐项留痕。
- **同行评审与可复现审查**：使用 `reviewer-response`、`reproducibility-audit`、`data-management-plan` 输出结构化回复信、产物清单与数据管理计划。

## 核心能力

- **7 个原子注册技能**：`literature-review`、`citation-audit`、`claim-evidence-audit`、`manuscript-preflight`、`reviewer-response`、`reproducibility-audit`、`data-management-plan`。
- **零运行时副作用**：纯 `SKILL.md` 声明，零运行时依赖、零网络外联、零磁盘写入。
- **透明降级机制**：未安装配套工具插件时，强制将对应核查项记入“未检查（not checked）”清单，不编造结论。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-research-skills
```

建议配合 `dsh-research-pack` 或按需安装 `dsh-cite-verify`、`dsh-retraction-watch`、`dsh-response-letter`、`dsh-research-report` 等工具插件。

## 安全与权限边界

- 仅在插件启动时只读加载安装包内的 7 份 `SKILL.md`。
- 原子校验：任一技能文件缺失或损坏将中止整包加载，防止半套流程进入工作区。
- 兼容 DSH `>=0.4.0-rc.1 <0.5.0-0` 与 Node `^24.22.3 || >=26.13.1`；Apache-2.0 开源协议。
