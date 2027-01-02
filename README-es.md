# dsh-research-skills

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Siete habilidades SOP de investigación para DeepSeek Harness: cada una termina en un registro o un veredicto explícito, nunca solo en prosa.**

![dsh-research-skills registered in the DeepSeek Harness Web UI](docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **4,142** (2026-11-10 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-10:2026-12-21/dsh-research-skills); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-research-skills` registra siete habilidades estructuradas de procedimiento operativo estándar (SOP) en DeepSeek Harness mediante `ctx.skills.register`: `literature-review`, `citation-audit`, `claim-evidence-audit`, `manuscript-preflight`, `reviewer-response`, `reproducibility-audit` y `data-management-plan`. Cada habilidad indica al agente la secuencia exacta de herramientas de investigación complementarias a invocar, el artefacto terminal requerido (como un informe de suficiencia, veredicto por referencia, tabla de cobertura o manifiesto de artefactos) y las afirmaciones que debe negarse a emitir sin evidencias respaldadas por herramientas. El complemento distribuye definiciones puras `SKILL.md` con cero dependencias de ejecución, cero acceso a red y cero estado local.

## Inicio rápido

Instala el paquete en tu espacio de trabajo de DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-research-skills
```

Habilita el complemento en tu configuración de DSH (habilitado por defecto):

```yaml
plugins:
  "dsh-research-skills":
    enabled: true
```

Una vez cargado, invoca cualquiera de los siete flujos de trabajo de forma natural en el chat (por ejemplo, solicitando una auditoría de citas, una verificación previa de manuscrito o una respuesta punto por punto a revisores) para que el host asocie el procedimiento `SKILL.md` correspondiente.

## Capacidades principales

- **SOP de revisión bibliográfica (`literature-review`)**: Guía el descubrimiento, cribado y síntesis bibliográfica para que cada revisión termine en un informe de suficiencia y una pista de auditoría sellada.
- **SOP de auditoría de citas (`citation-audit`)**: Exige resolución real de DOI/metadatos y comprobaciones de retractación para que cada referencia reciba un veredicto explícito por referencia y una exportación.
- **SOP de auditoría afirmación-evidencia (`claim-evidence-audit`)**: Encadena la extracción de afirmaciones con fragmentos de evidencia anclados para que cada aserción lleve una pista de veredicto afirmación-a-evidencia.
- **SOP de verificación previa de manuscrito (`manuscript-preflight`)**: Orquesta las comprobaciones previas al envío y exige una lista explícita de "no comprobado" junto a cada hallazgo.
- **SOP de respuesta a revisores (`reviewer-response`)**: Estructura la redacción de respuestas punto por punto en una tabla de cobertura numerada y una carta de respuesta completa.
- **SOP de reproducibilidad y DMP (`reproducibility-audit`, `data-management-plan`)**: Dirige la verificación de manifiestos de artefactos para comprobaciones de reproducibilidad y la redacción estructurada por secciones con preguntas abiertas para planes de gestión de datos.

## Cómo funciona

![dsh-research-skills atomic registration workflow](docs/assets/dsh-research-skills-flow-v5-light.svg)

Durante el inicio del complemento, `apply()` lee los siete archivos `skills/<name>/SKILL.md` desde disco y los registra atómicamente con `ctx.skills.register`. La validación es todo-o-nada: si algún archivo `SKILL.md` falta o está malformado, toda la llamada `apply()` falla limpiamente en lugar de registrar un conjunto parcial de habilidades. El complemento no registra herramientas propias; cada `SKILL.md` referencia herramientas concretas proporcionadas por complementos de investigación complementarios (`lit_search`, `cite_verify`, `claim_check`, `research_trail`, `repro_audit`, `dmp` y otros).

## Comandos, herramientas e interfaz

`dsh-research-skills` registra **7 habilidades** y **0 herramientas**:

| Habilidad | Escenario de activación | Salida terminal requerida |
|---|---|---|
| `literature-review` | Revisión, trabajo relacionado o mapa de evidencias | Informe de suficiencia + informe sellado |
| `citation-audit` | Verificación de lista de referencias y comprobación de retractación | Veredicto por referencia + exportación |
| `claim-evidence-audit` | Comprobación de afirmaciones del manuscrito frente a evidencias | Pista afirmación → evidencia → veredicto |
| `manuscript-preflight` | Verificación del manuscrito previa al envío | Hallazgos por comprobación + lista "no comprobado" |
| `reviewer-response` | Réplica punto por punto de revisión por pares | Tabla de cobertura + carta de respuesta |
| `reproducibility-audit` | Revisión de reproducibilidad de código/datos | Manifiesto de artefactos + veredicto de deriva |
| `data-management-plan` | DMP, ética o declaración de disponibilidad de datos | Secciones completadas + preguntas abiertas |

## Configuración

El complemento expone un único interruptor booleano (`enabled`, por defecto `true`). Consulta [docs/configuration.md](docs/configuration.md) para ver el esquema completo y los detalles de registro.

## Límites de seguridad, permisos y limitaciones conocidas

- **Cero efectos secundarios en ejecución**: El complemento no realiza solicitudes de red, no escribe archivos, no crea almacenamiento en el espacio de trabajo y no ejecuta comandos de shell.
- **Carga de habilidades de solo lectura**: El inicio únicamente lee los siete archivos `SKILL.md` incluidos dentro del directorio del paquete instalado.
- **Herramientas complementarias requeridas para la ejecución**: Las habilidades describen secuencias de llamadas a herramientas (`lit_search`, `cite_verify`, `claim_check`, etc.), pero no las incluyen; si un complemento complementario no está instalado, la habilidad instruye al agente a registrar esa comprobación en la lista "no comprobado" en lugar de fabricar resultados.
- **Registro atómico**: Un archivo `SKILL.md` dañado o ausente aborta toda la carga del complemento para que ningún conjunto de habilidades registrado a medias entre en el host.

## Compatibilidad

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Dependencias peer**: `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Dependencias de ejecución**: Ninguna (cero dependencias)

## Extensiones y uso avanzado

- **Componible con cualquier subconjunto de complementos de investigación**: Instala solo los complementos complementarios que necesites (como `dsh-cite-verify`, `dsh-retraction-watch`, `dsh-statcheck` o `dsh-response-letter`); los SOP se degradan limpiamente listando explícitamente las comprobaciones no disponibles.
- **Alineación con políticas del espacio de trabajo**: Combínalo con `dsh-research-report` para sellar las salidas producidas bajo cada SOP en una pista de sesión auditable.

## Preguntas frecuentes

**¿Instala `dsh-research-skills` automáticamente las herramientas de investigación subyacentes?**
No. Solo registra las siete definiciones SOP `SKILL.md`. Instala los complementos de herramientas complementarios que desees ejecutar junto a él.

**¿Por qué falla `apply()` por completo si un `SKILL.md` está malformado?**
El registro atómico evita que paquetes de flujo de trabajo parciales o incoherentes se carguen silenciosamente en un entorno de investigación.

**¿Envía este complemento texto del manuscrito por la red?**
No. Tiene cero código de red y cero dependencias de ejecución; el acceso a red solo ocurre en herramientas complementarias que lo requieran explícitamente.

## Ecosistema e interoperabilidad

`dsh-research-skills` sirve como capa de orquestación de flujos de trabajo en toda la suite de complementos de investigación PerryLink, referenciando herramientas de `dsh-lit-search`, `dsh-cite-verify`, `dsh-retraction-watch`, `dsh-claim-verify`, `dsh-statcheck`, `dsh-response-letter`, `dsh-research-report` y paquetes relacionados. Explora el catálogo completo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm test
pnpm run build
```

Licenciado bajo la licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
