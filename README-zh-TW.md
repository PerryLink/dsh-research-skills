# dsh-research-skills

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**面向 DeepSeek Harness 的七個科研 SOP 技能——每個流程都以證據紀錄或明確結論收尾，而非單純文字敘述。**

![dsh-research-skills registered in the DeepSeek Harness Web UI](docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 零執行期依賴
<!-- /automd:compat -->

### 首次體驗

> 對 `./paper.md` 執行 `citation-audit`，並輸出逐條參考文獻的核驗結論。

## 概覽

`dsh-research-skills` 透過 `ctx.skills.register` 向 DeepSeek Harness 註冊七個結構化科研標準作業程序（SOP）技能：`literature-review`、`citation-audit`、`claim-evidence-audit`、`manuscript-preflight`、`reviewer-response`、`reproducibility-audit` 與 `data-management-plan`。每個技能都會規範代理呼叫配套科研工具的順序、必須產出的終端產物（如充分性報告、逐條核驗結論、覆蓋率表格或產物清單），以及在缺乏工具證據時必須拒絕做出的斷言。本外掛僅隨附純 `SKILL.md` 定義，零執行期依賴、零網路存取且零本地狀態。

## 快速上手

在 DeepSeek Harness 工作區安裝套件：

```bash
dsh plugin --profile <name> add dsh-research-skills
```

於 DSH 設定檔中啟用（預設啟用）：

```yaml
plugins:
  "dsh-research-skills":
    enabled: true
```

載入後，在對話中輸入首條指令（例如：`對 ./paper.md 執行 citation-audit 並輸出逐條核驗結論`），宿主即會匹配對應的 `SKILL.md` 流程。

> **開始前須知**：本套件為**純技能外掛（透過 CLI 安裝，桌面端 GUI 顯示 `not-bundle` 屬正常現象）**。建議搭配 `dsh-research-pack` 以提供底層核驗工具（`cite_verify`、`claim_check`、`repro_audit` 等）；缺少工具時會明確列入「未檢查」清單。

## 核心能力

- **文獻綜述 SOP（`literature-review`）**：引導文獻檢索、篩選與綜合分析，以充分性報告與封存稽核軌跡收尾。
- **引文稽核 SOP（`citation-audit`）**：強制執行真實 DOI/中繼資料解析與撤稿檢查，輸出逐條文獻結論與匯出報告。
- **論點與證據稽核 SOP（`claim-evidence-audit`）**：將論點抽取與錨定證據片段串聯，為每條主張建立「論點→證據→結論」軌跡。
- **投稿前預檢 SOP（`manuscript-preflight`）**：編排投稿前各項核查，並強制隨每份結果附上明確的「未檢查」項目清單。
- **審稿回覆 SOP（`reviewer-response`）**：規範逐條回覆草擬流程，產出帶編號覆蓋率表格與完整回覆信。
- **可重現性與資料管理計畫 SOP（`reproducibility-audit`、`data-management-plan`）**：指導程式碼/資料產物清單核對，以及資料管理計畫結構化章節與待決問題清單。

## 運作原理

![dsh-research-skills atomic registration workflow](docs/assets/dsh-research-skills-flow-v5-light.svg)

外掛啟動時，`apply()` 會自磁碟讀取全部七份 `skills/<name>/SKILL.md` 並透過 `ctx.skills.register` 進行原子註冊。驗證採全有或全無模式：只要任一 `SKILL.md` 缺失或格式錯誤，整個 `apply()` 會乾淨失敗，避免半套技能進入宿主。本外掛本身不註冊任何工具，而是由各 `SKILL.md` 引用配套科研外掛提供的具體工具（`lit_search`、`cite_verify`、`claim_check`、`research_trail`、`repro_audit`、`dmp` 等）。

## 指令、工具與介面

`dsh-research-skills` 註冊 **7 個技能** 與 **0 個工具**：

| 技能 | 觸發場景 | 必備終端產物 |
|---|---|---|
| `literature-review` | 文獻綜述、相關工作或證據圖譜 | 充分性報告 + 封存報告 |
| `citation-audit` | 參考文獻核驗與撤稿檢查 | 逐條結論 + 匯出報告 |
| `claim-evidence-audit` | 稿件論點與證據對照檢查 | 論點 → 證據 → 結論軌跡 |
| `manuscript-preflight` | 投稿前全面預檢 | 分項發現 +「未檢查」清單 |
| `reviewer-response` | 逐條審稿意見回覆 | 覆蓋率表格 + 回覆信 |
| `reproducibility-audit` | 程式碼/資料可重現性審查 | 產物清單 + 漂移結論 |
| `data-management-plan` | DMP、倫理或資料可用性聲明 | 已完成章節 + 待決問題 |

## 設定

外掛僅公開單一布林開關（`enabled`，預設 `true`）。完整結構描述與註冊細節請參閱 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **零執行期副作用**：不發起網路請求、不寫入檔案、不建立工作區儲存，也不執行任何 Shell 指令。
- **唯讀技能載入**：啟動時僅讀取安裝目錄內隨附的七份 `SKILL.md`。
- **執行需搭配工具外掛**：技能描述工具呼叫順序但不內含工具本體；若配套外掛未安裝，技能會指示代理將該項記入「未檢查」清單，而非編造結果。
- **原子註冊**：任一 `SKILL.md` 損毀或缺失將中止整個外掛載入，確保工作區不會出現半殘技能組。

## 相容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer 依賴**：`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、`@perrylink/dsh-core`
- **執行期依賴**：無（零依賴）

## 擴充與進階用法

- **自由組合科研外掛子集**：僅安裝所需配套外掛（如 `dsh-cite-verify`、`dsh-retraction-watch`、`dsh-statcheck`、`dsh-response-letter`），SOP 會優雅降級並明列不可用項目。
- **工作區稽核對齊**：搭配 `dsh-research-report` 將各 SOP 產出封存為可稽核的會話軌跡。

## 常見問題

**安裝 `dsh-research-skills` 會自動安裝底層科研工具嗎？**
不會。它僅註冊七份 `SKILL.md` SOP 定義，請按需另行安裝配套工具外掛。

**為何只要一份 `SKILL.md` 格式錯誤就會讓整個 `apply()` 失敗？**
原子註冊可防止不完整或不一致的工作流靜默載入科研環境。

**本外掛會透過網路傳送稿件內容嗎？**
不會。本外掛零網路程式碼且零執行期依賴，網路存取僅發生於明確需要聯網的配套工具中。

## 生態與互通性

`dsh-research-skills` 作為 PerryLink 科研外掛套件的工作流編排層，串接 `dsh-lit-search`、`dsh-cite-verify`、`dsh-retraction-watch`、`dsh-claim-verify`、`dsh-statcheck`、`dsh-response-letter`、`dsh-research-report` 等套件。完整目錄請參閱 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm test
pnpm run build
```

採用 [Apache-2.0](LICENSE) 授權條款。
