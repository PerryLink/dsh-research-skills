# dsh-research-skills

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Sept compétences SOP de recherche pour DeepSeek Harness — chacune se termine par un enregistrement ou un verdict explicite, jamais par de la prose seule.**

![dsh-research-skills registered in the DeepSeek Harness Web UI](docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zéro dépendance d'exécution
<!-- /automd:compat -->

### Essayez d'abord ceci

> Exécutez `citation-audit` sur `./paper.md` et rapportez un verdict par référence.

## Aperçu

`dsh-research-skills` enregistre sept compétences de procédures opérationnelles standard (SOP) dans DeepSeek Harness via `ctx.skills.register` : `literature-review`, `citation-audit`, `claim-evidence-audit`, `manuscript-preflight`, `reviewer-response`, `reproducibility-audit` et `data-management-plan`. Chaque compétence précise la séquence d'outils de recherche compagnons à appeler, l'artefact final requis (rapport de suffisance, verdict par référence, tableau de couverture ou manifeste d'artefacts) et les affirmations à refuser sans preuve outillée. Le plugin ne contient que des définitions `SKILL.md` pures, sans dépendance d'exécution, sans accès réseau et sans état local.

## Démarrage rapide

Installez le paquet dans votre espace de travail DeepSeek Harness :

```bash
dsh plugin --profile <name> add dsh-research-skills
```

Activez le plugin dans votre configuration DSH (activé par défaut) :

```yaml
plugins:
  "dsh-research-skills":
    enabled: true
```

Une fois chargé, testez une première invite dans le chat (par exemple : `Run a citation-audit on ./paper.md and report per-reference verdicts`) afin que l'hôte sélectionne la procédure `SKILL.md` correspondante.

> **Avant de commencer** : il s'agit d'un **plugin uniquement basé sur des compétences (installé via CLI ; l'affichage `not-bundle` dans l'interface Desktop est attendu)**. Associez-le à `dsh-research-pack` pour disposer des outils de vérification sous-jacents (`cite_verify`, `claim_check`, `repro_audit`, etc.) ; les outils absents sont explicitement signalés comme non vérifiés.

## Capacités principales

- **SOP de revue de littérature (`literature-review`)** : guide la recherche, la sélection et la synthèse afin que chaque revue se conclue par un rapport de suffisance et une piste d'audit scellée.
- **SOP d'audit des citations (`citation-audit`)** : impose la résolution réelle DOI/métadonnées et la vérification des rétractations avec un verdict explicite par référence.
- **SOP d'audit affirmations-preuves (`claim-evidence-audit`)** : relie l'extraction d'affirmations aux extraits de preuves ancrés pour tracer chaque verdict.
- **SOP de contrôle pré-soumission (`manuscript-preflight`)** : orchestre les vérifications avant soumission et exige une liste explicite des points non vérifiés.
- **SOP de réponse aux évaluateurs (`reviewer-response`)** : structure la rédaction point par point en un tableau de couverture numéroté et une lettre de réponse complète.
- **SOP de reproductibilité et PGD (`reproducibility-audit`, `data-management-plan`)** : encadre la vérification du manifeste d'artefacts et la rédaction structurée des plans de gestion de données avec questions ouvertes.

## Fonctionnement

![dsh-research-skills atomic registration workflow](docs/assets/dsh-research-skills-flow-v5-light.svg)

Au démarrage du plugin, `apply()` lit les sept fichiers `skills/<name>/SKILL.md` sur disque et les enregistre de manière atomique via `ctx.skills.register`. La validation est tout-ou-rien : si un fichier `SKILL.md` manque ou est mal formé, tout l'appel `apply()` échoue proprement au lieu d'enregistrer un jeu partiel. Le plugin n'enregistre aucun outil propre ; chaque `SKILL.md` référence des outils fournis par les plugins compagnons (`lit_search`, `cite_verify`, `claim_check`, `research_trail`, `repro_audit`, `dmp`, etc.).

## Commandes, outils et interface

`dsh-research-skills` enregistre **7 compétences** et **0 outil** :

| Compétence | Scénario de déclenchement | Sortie finale requise |
|---|---|---|
| `literature-review` | Revue, état de l'art ou carte des preuves | Rapport de suffisance + rapport scellé |
| `citation-audit` | Vérification des références et rétractations | Verdict par référence + export |
| `claim-evidence-audit` | Confrontation des affirmations aux preuves | Piste affirmation → preuve → verdict |
| `manuscript-preflight` | Vérification avant soumission | Résultats par contrôle + liste non vérifiée |
| `reviewer-response` | Réponse point par point aux évaluateurs | Tableau de couverture + lettre de réponse |
| `reproducibility-audit` | Revue de reproductibilité code/données | Manifeste d'artefacts + verdict de dérive |
| `data-management-plan` | PGD, éthique ou déclaration de disponibilité | Sections complètes + questions ouvertes |

## Configuration

Le plugin expose un unique interrupteur booléen (`enabled`, par défaut `true`). Consultez [docs/configuration.md](docs/configuration.md) pour le schéma complet.

## Limites de sécurité, permissions et limitations connues

- **Aucun effet de bord à l'exécution** : aucune requête réseau, aucune écriture de fichier, aucun stockage local et aucune commande shell.
- **Chargement en lecture seule** : le démarrage lit uniquement les sept fichiers `SKILL.md` fournis dans le paquet installé.
- **Outils compagnons requis pour l'exécution** : les compétences décrivent les appels d'outils sans les embarquer ; si un plugin compagnon est absent, le contrôle est consigné comme non vérifié plutôt qu'inventé.
- **Enregistrement atomique** : un fichier `SKILL.md` corrompu ou manquant interrompt tout le chargement du plugin.

## Compatibilité

- **DeepSeek Harness** : `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`)
- **Node.js** : `^24.22.3 || >=26.13.1`
- **Dépendances peer** : `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **Dépendances d'exécution** : aucune (zéro dépendance)

## Extensions et utilisation avancée

- **Composable avec n'importe quel sous-ensemble de plugins de recherche** : installez uniquement les plugins nécessaires (`dsh-cite-verify`, `dsh-retraction-watch`, `dsh-statcheck`, `dsh-response-letter`, etc.) ; les SOP se dégradent proprement en listant les vérifications indisponibles.
- **Alignement avec la piste d'audit** : associez-le à `dsh-research-report` pour sceller les sorties produites sous chaque SOP.

## FAQ

**`dsh-research-skills` installe-t-il automatiquement les outils de recherche sous-jacents ?**
Non. Il enregistre uniquement les sept définitions SOP `SKILL.md`. Installez séparément les plugins d'outils souhaités.

**Pourquoi `apply()` échoue-t-il entièrement si un seul `SKILL.md` est invalide ?**
L'enregistrement atomique évite qu'un jeu de procédures incomplet ou incohérent ne soit chargé silencieusement.

**Ce plugin envoie-t-il le texte du manuscrit sur le réseau ?**
Non. Il ne contient aucun code réseau ni dépendance d'exécution ; l'accès réseau n'intervient que dans les outils compagnons qui le requièrent explicitement.

## Écosystème et interopérabilité

`dsh-research-skills` joue le rôle de couche d'orchestration au sein de la suite de recherche PerryLink (`dsh-lit-search`, `dsh-cite-verify`, `dsh-retraction-watch`, `dsh-claim-verify`, `dsh-statcheck`, `dsh-response-letter`, `dsh-research-report`, etc.). Parcourez le catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm test
pnpm run build
```

Distribué sous licence [Apache-2.0](LICENSE).
