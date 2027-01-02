# dsh-research-skills

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness 向けの 7 つの研究 SOP スキル — すべて証拠記録または明示的な判定で終了し、単なる文章だけで終わりません。**

![dsh-research-skills registered in the DeepSeek Harness Web UI](docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node `^24.22.3 || >=26.13.1` · Apache-2.0 · ランタイム依存なし
<!-- /automd:compat -->

### まずはここから

> `./paper.md` に対して `citation-audit` を実行し、参考文献ごとの判定を報告してください。

## 概要

`dsh-research-skills` は、`ctx.skills.register` を通じて 7 つの構造化研究 SOP スキル（`literature-review`、`citation-audit`、`claim-evidence-audit`、`manuscript-preflight`、`reviewer-response`、`reproducibility-audit`、`data-management-plan`）を DeepSeek Harness に登録します。各スキルは呼び出すべき連携研究ツールの順序、必須の最終成果物（十分性レポート、文献別判定、カバレッジ表、アーティファクト一覧など）、およびツール証拠なしに主張してはならない境界を定義します。純粋な `SKILL.md` 定義のみを含み、ランタイム依存・ネットワーク通信・ローカル状態はすべてゼロです。

## クイックスタート

DeepSeek Harness ワークスペースにパッケージをインストールします。

```bash
dsh plugin --profile <name> add dsh-research-skills
```

DSH 設定で有効化します（デフォルトで有効）。

```yaml
plugins:
  "dsh-research-skills":
    enabled: true
```

読み込み後、チャットで最初のプロンプト（例：`./paper.md に対して citation-audit を実行し、参考文献ごとの判定を報告してください`）を試すと、対応する `SKILL.md` 手順が適用されます。

> **始める前に**：これは**スキル専用プラグイン（CLI インストール；Desktop GUI で `not-bundle` と表示されるのは正常）**です。検証ツール（`cite_verify`、`claim_check`、`repro_audit` など）を利用するには `dsh-research-pack` と併用してください。未導入のツールは明示的に「未チェック」として報告されます。

## 主な機能

- **文献レビュー SOP（`literature-review`）**：検索・スクリーニング・統合をガイドし、十分性レポートと封印済み監査証跡で終了します。
- **引用監査 SOP（`citation-audit`）**：実際の DOI／メタデータ解決と撤回チェックを強制し、文献ごとの判定とエクスポートを出力します。
- **主張・証拠監査 SOP（`claim-evidence-audit`）**：主張抽出とアンカー済み証拠スパンを連結し、主張→証拠→判定の証跡を構築します。
- **投稿前プリフライト SOP（`manuscript-preflight`）**：投稿前チェックを統合し、すべての結果に明示的な「未チェック」一覧を添付します。
- **査読回答 SOP（`reviewer-response`）**：逐条反論の作成を構造化し、番号付きカバレッジ表と完全な回答書を出力します。
- **再現性・DMP SOP（`reproducibility-audit`、`data-management-plan`）**：再現性のためのアーティファクト一覧検証と、未解決課題を伴うデータ管理計画作成を導きます。

## 仕組み

![dsh-research-skills atomic registration workflow](docs/assets/dsh-research-skills-flow-v5-light.svg)

起動時に `apply()` が 7 つの `skills/<name>/SKILL.md` ファイルをディスクから読み込み、`ctx.skills.register` でアトミックに登録します。検証はオール・オア・ナッシングであり、1 つでも欠損または不正な `SKILL.md` がある場合は部分登録を行わずクリーンに失敗します。本プラグイン自体はツールを登録せず、連携研究プラグインのツール（`lit_search`、`cite_verify`、`claim_check`、`research_trail`、`repro_audit`、`dmp` など）を参照します。

## コマンド・ツール・UI

`dsh-research-skills` は **7 スキル** と **0 ツール** を登録します。

| スキル | トリガー場面 | 必須の最終出力 |
|---|---|---|
| `literature-review` | 文献レビュー・関連研究・エビデンスマップ | 十分性レポート + 封印済みレポート |
| `citation-audit` | 参考文献検証と撤回チェック | 文献別判定 + エクスポート |
| `claim-evidence-audit` | 原稿の主張と証拠の突合 | 主張 → 証拠 → 判定の証跡 |
| `manuscript-preflight` | 投稿前の総合チェック | 項目別所見 + 「未チェック」一覧 |
| `reviewer-response` | 査読コメントへの逐条回答 | カバレッジ表 + 回答書 |
| `reproducibility-audit` | コード／データの再現性レビュー | アーティファクト一覧 + ドリフト判定 |
| `data-management-plan` | DMP・倫理・データ公開声明 | 完成セクション + 未解決課題 |

## 設定

公開される設定項目は単一の真偽値トグル（`enabled`、デフォルト `true`）のみです。完全なスキーマは [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **ランタイム副作用ゼロ**：ネットワーク通信、ファイル書き込み、ワークスペース保存、シェル実行を一切行いません。
- **読み取り専用のスキル読み込み**：起動時にインストール済みパッケージ内の 7 つの `SKILL.md` を読むだけです。
- **実行には連携ツールが必要**：ツール自体は同梱しないため、未導入のチェックは推測せず「未チェック」として記録するよう指示します。
- **アトミック登録**：1 つでも破損した `SKILL.md` があれば全体の読み込みを中止します。

## 互換性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer 依存**：`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、`@perrylink/dsh-core`
- **ランタイム依存**：なし（ゼロ依存）

## 拡張と高度な使い方

- **任意の研究プラグイン構成と併用可能**：必要な連携プラグイン（`dsh-cite-verify`、`dsh-retraction-watch`、`dsh-statcheck`、`dsh-response-letter` など）だけを導入しても、未導入項目を明示して安全に動作します。
- **監査証跡との連携**：`dsh-research-report` と併用し、各 SOP の成果物を監査可能なセッション証跡として封印できます。

## よくある質問

**`dsh-research-skills` を入れると研究ツールも自動でインストールされますか？**
いいえ。7 つの `SKILL.md` SOP 定義のみを登録します。必要なツールプラグインは別途インストールしてください。

**なぜ 1 つの `SKILL.md` が不正なだけで `apply()` 全体が失敗するのですか？**
不完全または不整合なワークフローが研究環境へ暗黙に読み込まれるのを防ぐためです。

**原稿テキストが外部ネットワークに送信されますか？**
いいえ。ネットワークコードもランタイム依存も一切含みません。通信は明示的にネットワークを使う連携ツールのみで発生します。

## エコシステムと相互運用性

`dsh-research-skills` は PerryLink 研究プラグイン群のワークフローオーケストレーション層として、`dsh-lit-search`、`dsh-cite-verify`、`dsh-retraction-watch`、`dsh-claim-verify`、`dsh-statcheck`、`dsh-response-letter`、`dsh-research-report` などと連携します。全カタログは [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm test
pnpm run build
```

[Apache-2.0](LICENSE) ライセンスの下で公開されています。
