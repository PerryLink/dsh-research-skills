# dsh-research-skills

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness용 7가지 연구 SOP 스킬 — 모든 절차가 단순 산문이 아닌 증거 기록 또는 명시적 판정으로 마무리됩니다.**

![dsh-research-skills registered in the DeepSeek Harness Web UI](docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 호환) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 런타임 의존성 없음
<!-- /automd:compat -->

### 먼저 해보기

> `./paper.md`에 대해 `citation-audit`를 실행하고 참고문헌별 판정을 보고해 주세요.

## 개요

`dsh-research-skills`는 `ctx.skills.register`를 통해 7가지 구조화된 연구 표준운영절차(SOP) 스킬(`literature-review`, `citation-audit`, `claim-evidence-audit`, `manuscript-preflight`, `reviewer-response`, `reproducibility-audit`, `data-management-plan`)을 DeepSeek Harness에 등록합니다. 각 스킬은 호출해야 할 연계 연구 도구 순서, 필수 최종 산출물(충분성 보고서, 참고문헌별 판정, 커버리지 표, 아티팩트 매니페스트 등), 그리고 도구 근거 없이 단정해서는 안 되는 경계를 지정합니다. 순수 `SKILL.md` 정의만 포함하며 런타임 의존성, 네트워크 접근, 로컬 상태가 전혀 없습니다.

## 빠른 시작

DeepSeek Harness 워크스페이스에 패키지를 설치합니다.

```bash
dsh plugin --profile <name> add dsh-research-skills
```

DSH 설정에서 플러그인을 활성화합니다(기본 활성화).

```yaml
plugins:
  "dsh-research-skills":
    enabled: true
```

로드 후 채팅에서 첫 프롬프트(예: `./paper.md에 대해 citation-audit를 실행하고 참고문헌별 판정을 보고해 주세요`)를 입력하면 해당 `SKILL.md` 절차가 적용됩니다.

> **시작하기 전에**: 이 패키지는 **스킬 전용 플러그인(CLI 설치, Desktop GUI에서 `not-bundle`로 표시되는 것이 정상)**입니다. 하위 검증 도구(`cite_verify`, `claim_check`, `repro_audit` 등)를 함께 사용하려면 `dsh-research-pack`을 설치하세요. 누락된 도구는 명시적으로 '미검사'로 보고됩니다.

## 핵심 기능

- **문헌 고찰 SOP (`literature-review`)**: 문헌 탐색·선별·종합을 안내하며 충분성 보고서와 봉인된 감사 추적 기록으로 마무리합니다.
- **인용 감사 SOP (`citation-audit`)**: 실제 DOI/메타데이터 조회와 철회 여부 점검을 강제해 참고문헌별 판정과 내보내기를 생성합니다.
- **주장-근거 감사 SOP (`claim-evidence-audit`)**: 주장 추출과 근거 구간 연결을 통해 주장→근거→판정 추적을 남깁니다.
- **투고 전 사전 점검 SOP (`manuscript-preflight`)**: 투고 전 점검을 조율하고 모든 결과에 명시적 '미검사' 목록을 포함하도록 요구합니다.
- **심사위원 답변 SOP (`reviewer-response`)**: 항목별 반박 작성 절차를 번호 매긴 커버리지 표와 완성된 답변서로 구조화합니다.
- **재현성 및 DMP SOP (`reproducibility-audit`, `data-management-plan`)**: 재현성 아티팩트 매니페스트 검증과 미결 질문이 포함된 데이터 관리 계획 작성을 안내합니다.

## 동작 방식

![dsh-research-skills atomic registration workflow](docs/assets/dsh-research-skills-flow-v5-light.svg)

플러그인 시작 시 `apply()`가 디스크에서 7개의 `skills/<name>/SKILL.md` 파일을 모두 읽어 `ctx.skills.register`로 원자적으로 등록합니다. 검증은 전부 성공 또는 전부 실패 방식으로 동작하므로, 하나라도 누락되거나 손상된 `SKILL.md`가 있으면 부분 등록 없이 깔끔하게 실패합니다. 본 플러그인 자체는 도구를 등록하지 않으며, 연계 연구 플러그인의 도구(`lit_search`, `cite_verify`, `claim_check`, `research_trail`, `repro_audit`, `dmp` 등)를 참조합니다.

## 명령어, 도구 및 UI

`dsh-research-skills`는 **7개 스킬**과 **0개 도구**를 등록합니다.

| 스킬 | 트리거 시나리오 | 필수 최종 산출물 |
|---|---|---|
| `literature-review` | 문헌 고찰, 관련 연구, 근거 지도 | 충분성 보고서 + 봉인된 보고서 |
| `citation-audit` | 참고문헌 검증 및 철회 확인 | 참고문헌별 판정 + 내보내기 |
| `claim-evidence-audit` | 원고 주장과 근거 대조 | 주장 → 근거 → 판정 추적 |
| `manuscript-preflight` | 투고 전 원고 사전 점검 | 항목별 발견 + '미검사' 목록 |
| `reviewer-response` | 심사위원 의견 항목별 답변 | 커버리지 표 + 답변서 |
| `reproducibility-audit` | 코드/데이터 재현성 검토 | 아티팩트 매니페스트 + 드리프트 판정 |
| `data-management-plan` | DMP, 윤리 또는 데이터 공개 선언 | 완성된 섹션 + 미결 질문 |

## 설정

단일 불리언 토글(`enabled`, 기본값 `true`)만 노출합니다. 전체 스키마와 등록 세부 사항은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **런타임 부작용 없음**: 네트워크 요청, 파일 쓰기, 워크스페이스 저장소 생성, 셸 명령 실행을 전혀 수행하지 않습니다.
- **읽기 전용 스킬 로딩**: 시작 시 설치된 패키지 디렉터리 내 7개 `SKILL.md` 파일만 읽습니다.
- **실행 시 연계 도구 필요**: 도구 자체를 번들하지 않으므로 연계 플러그인이 없으면 결과를 지어내지 않고 '미검사' 목록에 기록하도록 지시합니다.
- **원자적 등록**: 손상되거나 누락된 `SKILL.md`가 있으면 전체 플러그인 로드를 중단합니다.

## 호환성

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 호환)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer 의존성**: `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **런타임 의존성**: 없음(제로 의존성)

## 확장 및 고급 사용법

- **필요한 연구 플러그인만 선택 조합**: `dsh-cite-verify`, `dsh-retraction-watch`, `dsh-statcheck`, `dsh-response-letter` 등 필요한 연계 플러그인만 설치해도 미설치 항목을 명시하며 안전하게 동작합니다.
- **감사 추적 연계**: `dsh-research-report`와 함께 사용하면 각 SOP 산출물을 감사 가능한 세션 기록으로 봉인할 수 있습니다.

## 자주 묻는 질문

**`dsh-research-skills`가 하위 연구 도구를 자동으로 설치하나요?**
아니요. 7개의 `SKILL.md` SOP 정의만 등록합니다. 필요한 도구 플러그인을 함께 설치해 주세요.

**`SKILL.md` 하나만 잘못되어도 `apply()` 전체가 실패하는 이유는 무엇인가요?**
불완전하거나 일관되지 않은 워크플로 묶음이 연구 환경에 조용히 로드되는 것을 방지하기 위함입니다.

**이 플러그인이 원고 텍스트를 네트워크로 전송하나요?**
아니요. 네트워크 코드와 런타임 의존성이 전혀 없으며, 네트워크 접근은 명시적으로 필요한 연계 도구에서만 발생합니다.

## 생태계 및 상호운용성

`dsh-research-skills`는 PerryLink 연구 플러그인 제품군의 워크플로 오케스트레이션 계층으로 `dsh-lit-search`, `dsh-cite-verify`, `dsh-retraction-watch`, `dsh-claim-verify`, `dsh-statcheck`, `dsh-response-letter`, `dsh-research-report` 등과 연동됩니다. 전체 카탈로그는 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm test
pnpm run build
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
