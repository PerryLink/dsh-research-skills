# dsh-research-skills

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Sieben Forschungs-SOP-Skills für DeepSeek Harness — jeder endet mit einem Nachweisdatensatz oder einem expliziten Urteil, niemals nur mit Prosa.**

![dsh-research-skills registered in the DeepSeek Harness Web UI](docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Keine Laufzeitabhängigkeiten
<!-- /automd:compat -->

### Zuerst ausprobieren

> Führe `citation-audit` für `./paper.md` aus und gib pro Referenz ein explizites Prüfergebnis aus.

## Überblick

`dsh-research-skills` registriert sieben strukturierte Standardarbeitsanweisungen (SOP-Skills) über `ctx.skills.register` in DeepSeek Harness: `literature-review`, `citation-audit`, `claim-evidence-audit`, `manuscript-preflight`, `reviewer-response`, `reproducibility-audit` und `data-management-plan`. Jeder Skill legt die genaue Reihenfolge der Begleit-Tools, das verpflichtende Abschlussartefakt (z. B. Hinlänglichkeitsbericht, Referenzurteil, Abdeckungstabelle oder Artefaktmanifest) sowie die Grenzen fest, die ohne Tool-Nachweis nicht überschritten werden dürfen. Das Plugin liefert reine `SKILL.md`-Definitionen ohne Laufzeitabhängigkeiten, ohne Netzwerkzugriff und ohne lokalen Zustand.

## Schnellstart

Paket im DeepSeek-Harness-Workspace installieren:

```bash
dsh plugin --profile <name> add dsh-research-skills
```

Plugin in der DSH-Konfiguration aktivieren (standardmäßig aktiv):

```yaml
plugins:
  "dsh-research-skills":
    enabled: true
```

Nach dem Laden im Chat einen ersten Prompt testen (z. B. `Run a citation-audit on ./paper.md and report per-reference verdicts`), damit der Host das passende `SKILL.md`-Verfahren auswählt.

> **Vor dem Start**: Dies ist ein **reines Skill-Plugin (CLI-Installation; die Anzeige `not-bundle` in der Desktop-GUI ist normal)**. Kombinieren Sie es mit `dsh-research-pack`, damit die zugrunde liegenden Prüfwerkzeuge (`cite_verify`, `claim_check`, `repro_audit` usw.) verfügbar sind; fehlende Tools werden ausdrücklich als nicht geprüft ausgewiesen.

## Kernfunktionen

- **Literaturrecherche-SOP (`literature-review`)**: Führt Suche, Screening und Synthese bis zu einem Hinlänglichkeitsbericht samt versiegeltem Audit-Trail.
- **Zitationsprüfungs-SOP (`citation-audit`)**: Erzwingt echte DOI-/Metadatenauflösung und Rückzugsprüfungen mit explizitem Urteil pro Referenz.
- **Behauptungs-Evidenz-SOP (`claim-evidence-audit`)**: Verknüpft extrahierte Behauptungen mit verankerten Belegstellen zu einem nachvollziehbaren Urteilspfad.
- **Einreichungs-Preflight-SOP (`manuscript-preflight`)**: Koordiniert Vorabprüfungen und verlangt neben jedem Befund eine explizite „nicht geprüft“-Liste.
- **Gutachterantwort-SOP (`reviewer-response`)**: Strukturiert Punkt-für-Punkt-Erwiderungen in eine nummerierte Abdeckungstabelle und ein vollständiges Antwortschreiben.
- **Reproduzierbarkeits- & DMP-SOPs (`reproducibility-audit`, `data-management-plan`)**: Steuert Artefaktmanifest-Prüfungen und strukturierte Datenmanagementpläne mit offenen Fragen.

## Funktionsweise

![dsh-research-skills atomic registration workflow](docs/assets/dsh-research-skills-flow-v5-light.svg)

Beim Start liest `apply()` alle sieben `skills/<name>/SKILL.md`-Dateien von der Festplatte und registriert sie atomar über `ctx.skills.register`. Die Prüfung gilt nach dem Alles-oder-nichts-Prinzip: Fehlt eine `SKILL.md`-Datei oder ist sie fehlerhaft, bricht `apply()` sauber ab, statt ein unvollständiges Skill-Set zu registrieren. Das Plugin registriert keine eigenen Tools; jede `SKILL.md` verweist auf Werkzeuge der Begleit-Plugins (`lit_search`, `cite_verify`, `claim_check`, `research_trail`, `repro_audit`, `dmp` usw.).

## Befehle, Tools & UI

`dsh-research-skills` registriert **7 Skills** und **0 Tools**:

| Skill | Auslöseszenario | Erforderliche Endausgabe |
|---|---|---|
| `literature-review` | Literaturüberblick, Related Work oder Evidenzkarte | Hinlänglichkeitsbericht + versiegelter Bericht |
| `citation-audit` | Literaturverzeichnis- und Rückzugsprüfung | Urteil pro Referenz + Export |
| `claim-evidence-audit` | Abgleich von Manuskriptaussagen mit Belegen | Behauptung → Beleg → Urteilspfad |
| `manuscript-preflight` | Prüfung vor der Einreichung | Befunde je Prüfung + „nicht geprüft“-Liste |
| `reviewer-response` | Punkt-für-Punkt-Gutachterantwort | Abdeckungstabelle + Antwortschreiben |
| `reproducibility-audit` | Code-/Daten-Reproduzierbarkeitsprüfung | Artefaktmanifest + Drift-Urteil |
| `data-management-plan` | DMP, Ethik oder Datenverfügbarkeitserklärung | Ausgefüllte Abschnitte + offene Fragen |

## Konfiguration

Das Plugin stellt einen einzelnen booleschen Schalter (`enabled`, Standard `true`) bereit. Das vollständige Schema finden Sie in [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Keine Laufzeit-Nebeneffekte**: Keine Netzwerkanfragen, keine Dateischreibvorgänge, kein Workspace-Speicher und keine Shell-Befehle.
- **Schreibgeschütztes Laden**: Beim Start werden ausschließlich die sieben mitgelieferten `SKILL.md`-Dateien gelesen.
- **Begleit-Tools erforderlich**: Skills beschreiben Tool-Aufrufe, bündeln die Tools aber nicht; fehlende Prüfungen werden als nicht geprüft vermerkt statt erfunden.
- **Atomare Registrierung**: Eine fehlende oder beschädigte `SKILL.md` bricht das gesamte Laden ab.

## Kompatibilität

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer-Abhängigkeiten**: `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **Laufzeitabhängigkeiten**: Keine

## Erweiterungen & fortgeschrittene Nutzung

- **Mit beliebiger Teilmenge kombinierbar**: Installieren Sie nur die benötigten Begleit-Plugins (`dsh-cite-verify`, `dsh-retraction-watch`, `dsh-statcheck`, `dsh-response-letter` usw.); die SOPs degradieren transparent.
- **Audit-Trail-Integration**: Kombinieren Sie das Plugin mit `dsh-research-report`, um alle SOP-Ergebnisse in einem prüfbaren Sitzungsprotokoll zu versiegeln.

## FAQ

**Installiert `dsh-research-skills` die zugrunde liegenden Forschungstools automatisch?**
Nein. Es registriert lediglich die sieben `SKILL.md`-SOP-Definitionen. Installieren Sie die gewünschten Tool-Plugins separat.

**Warum schlägt `apply()` vollständig fehl, wenn eine einzelne `SKILL.md` fehlerhaft ist?**
Die atomare Registrierung verhindert, dass unvollständige oder inkonsistente Workflow-Pakete unbemerkt geladen werden.

**Sendet dieses Plugin Manuskripttext über das Netzwerk?**
Nein. Es enthält weder Netzwerkcode noch Laufzeitabhängigkeiten; Netzwerkzugriffe erfolgen nur in Begleit-Tools, die dies explizit erfordern.

## Ökosystem & Interoperabilität

`dsh-research-skills` bildet die Workflow-Orchestrierungsschicht der PerryLink-Forschungs-Suite (`dsh-lit-search`, `dsh-cite-verify`, `dsh-retraction-watch`, `dsh-claim-verify`, `dsh-statcheck`, `dsh-response-letter`, `dsh-research-report` u. a.). Den Gesamtkatalog finden Sie in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm test
pnpm run build
```

Lizenziert unter [Apache-2.0](LICENSE).
