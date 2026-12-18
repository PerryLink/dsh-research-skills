<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-skills-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-skills/main/docs/assets/dsh-research-skills-hero-en-light.webp" width="100%" alt="dsh-research-skills: सात में से तीन SOP स्किल — literature-review पर्याप्तता रिपोर्ट पर समाप्त होता है, citation-audit प्रति-संदर्भ निर्णय पर, manuscript-preflight निष्कर्षों और न-जाँची-सूची पर — दाईं ओर सात स्किल निर्देशिकाएँ, apply() के पंजीकरण तथ्य और बिना-टूल/बिना-नेटवर्क की सीमा">
</picture>

# dsh-research-skills

**DeepSeek Harness के लिए सात रिसर्च SOP स्किल — हर एक किसी रिकॉर्ड या स्पष्ट निर्णय पर समाप्त होता है, केवल गद्य पर कभी नहीं।**

*साहित्य समीक्षा · साइटेशन ऑडिट · दावा/प्रमाण ऑडिट · पांडुलिपि प्रीफ़्लाइट · समीक्षक-उत्तर · प्रतिलिपि-क्षमता ऑडिट · डेटा-प्रबंधन योजना। प्लगइन स्किल के बॉडी पंजीकृत करता है; टूल अपने-अपने पैकेज में रहते हैं।*

अंतिम सत्यापन: DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-18).

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)

</div>

---

## स्किल

| स्किल | कब इस्तेमाल करें | किस पर समाप्त होता है |
|---|---|---|
| `literature-review` | समीक्षा / related work / प्रमाण-मानचित्र माँगा जाए | पर्याप्तता रिपोर्ट + सीलबंद रिपोर्ट |
| `citation-audit` | संदर्भ-सूची वास्तविक, सही और अपरिवर्तित (retraction-मुक्त) होनी चाहिए | प्रति-संदर्भ निर्णय + निर्यात |
| `claim-evidence-audit` | दावों को उनके प्रमाण के सामने जाँचना हो | दावा → प्रमाण → निर्णय का ट्रेल |
| `manuscript-preflight` | उपयोगकर्ता सबमिशन की तैयारी में हो | जाँच-वार निष्कर्ष + "जाँच नहीं हुआ" सूची |
| `reviewer-response` | समीक्षकों की टिप्पणियों पर बिंदु-दर-बिंदु पत्र चाहिए | कवरेज तालिका + उत्तर पत्र |
| `reproducibility-audit` | "क्या कोई इसे दोबारा पैदा कर सकता है?" | आर्टिफ़ैक्ट मैनिफ़ेस्ट + ड्रिफ्ट निर्णय |
| `data-management-plan` | DMP / नैतिकता / डेटा-उपलब्धता वक्तव्य देना हो | पूर्ण अनुभाग + खुले प्रश्न |

हर `SKILL.md` ठोस टूल (`lit_search`, `cite_verify`, `claim_check`, `research_trail`, `repro_audit`, `dmp`, …), उन्हें किस क्रम में कॉल करना है, और क्या कभी दावा नहीं करना है — यह सब लिखता है।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-skills-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-skills/main/docs/assets/dsh-research-skills-flow-v5-light.svg" width="100%" alt="dsh-research-skills संरचना: क्रमबद्ध skills/<name>/SKILL.md पढ़े जाते हैं, उनका YAML frontmatter और बॉडी पार्स और सत्यापित की जाती है, फिर हर एक ctx.skills.register से पंजीकृत होता है जिससे सत्र के स्किल कैटलॉग में सातों आ जाएँ; पार्स किए गए फ़ील्ड और पंजीकरण की सीमा दाईं ओर हैं, और पैकेज गेट प्रकाशित फ़ाइल-सूची तथा खाली रनटाइम-निर्भरता समुच्चय को ईमानदार रखता है">
</picture>

*संरचना: लोड → पार्स → पंजीकरण; सातों `SKILL.md` बॉडी ही पूरा प्लगइन हैं, और वे जिन टूल के नाम लेते हैं वे दूसरे पैकेज में रहते हैं। डायग्राम के अंदर के टोकन लेबल असली API और फ़ील्ड नाम हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए काम आता है।*

## इंस्टॉल

```sh
dsh plugin --profile <name> add dsh-research-skills
dsh --profile <name> --dump-config | grep dsh-research-skills
```

स्किल सत्र के स्किल कैटलॉग में दिखते हैं; वे जिन टूल का संदर्भ देते हैं वे अलग पैकेज हैं (पूरा सेट चाहिए तो research suite इंस्टॉल करें)।

## यह क्या नहीं करता

- **कोई टूल नहीं, कोई स्टोरेज नहीं, कोई नेटवर्क नहीं।** यह केवल `ctx.skills.register` कॉल करता है।
- **कोई छिपे निर्देश नहीं।** हर बॉडी इस पैकेज में एक सादा `SKILL.md` है।
- **किसी पत्रिका के विशेष नियम नहीं।** चेकलिस्ट स्किल बताते हैं कि वे किन शुरुआती गाइडलाइन मदों को कवर करते हैं और किन्हें नहीं।
- **आंशिक पंजीकरण नहीं।** एक विकृत `SKILL.md` उस skill को चुपचाप छोड़ने के बजाय पूरा apply विफल कर देता है; फ़ाइल ठीक करके दोबारा लोड करें।

## संगतता

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (2026-12-18 को सत्यापित); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0`; DSH peer श्रेणियाँ `package.json` में हैं। |
| Node | `^22.19.0 \|\| >=24.9.0` |
| रनटाइम निर्भरताएँ | **शून्य** |

## विकास

![dsh-research-skills टेस्ट सूट और पैकेज गेट: 3 टेस्ट की इलस्ट्रेटिव मॉकअप — सातों SKILL.md फ़ाइलें लोड होती हैं, गलत frontmatter अस्वीकार होता है, सातों स्किल ctx.skills से पंजीकृत होते हैं और enabled: false किसी को भी पंजीकृत नहीं करता — इसके बाद पैकेज और लॉकफ़ाइल गेट का आउटपुट](https://raw.githubusercontent.com/PerryLink/dsh-research-skills/main/docs/assets/dsh-research-skills-demo.gif)

*एनिमेटेड: 2026-11-21 को `pnpm test`, `pnpm run verify:package` और `pnpm run check:lockfile` का असली आउटपुट (1 फ़ाइल में 3 टेस्ट; प्लगइन का कोई CLI नहीं है, इसलिए उसका अपना सूट और पैकेज गेट ही रन हैं)। पास-मार्कर छोड़ा गया है क्योंकि टर्मिनल फ़ॉन्ट में वह ग्लिफ़ नहीं है; फ़ाइल नाम, गिनतियाँ और गेट की पंक्तियाँ शब्दशः हैं।*

**DSH वेब UI का वास्तविक स्क्रीनशॉट** (2026-12-13, DSH 0.3.0-rc.1): इस पैकेज को अलग `DSH_HOME` में `dsh plugin --profile web add` से इंस्टॉल करके `dsh web` से चलाने के बाद का Plugins → Installed प्लगइन विवरण पृष्ठ — नाम Research Skills, संस्करण बैज v0.1.9, पैकेज id dsh-research-skills, विवरण, सक्रिय करने का टॉगल और कंपोनेंट स्थिति `1 total · 1 running`।

![dsh-research-skills का वास्तविक DSH वेब UI स्क्रीनशॉट: Plugins → Installed प्लगइन विवरण पृष्ठ, जिसमें नाम Research Skills, संस्करण बैज v0.1.9 और कंपोनेंट स्थिति 1 total · 1 running दिखती है](https://raw.githubusercontent.com/PerryLink/dsh-research-skills/main/docs/assets/dsh-research-skills-plugins-card-2026-12-13.png)

*यह चित्र DSH वेब UI का वास्तविक स्क्रीनशॉट है, रेंडर नहीं; ऊपर के पुराने चित्र अभी भी इलस्ट्रेटिव मॉकअप हैं।*

```sh
pnpm install
pnpm run check:lockfile
pnpm typecheck
pnpm test
pnpm build
pnpm verify:package
```

लॉकफ़ाइल ठीक वैसे ही कमिट की जाती है जैसे `pnpm install --lockfile-only` उसे लिखता है (दो दस्तावेज़: पहले pnpm का स्वयं का पैकेज-मैनेजर दस्तावेज़, फिर प्रोजेक्ट दस्तावेज़), इसलिए लोकल इंस्टॉल उसे दोबारा नहीं लिखता। `pnpm run check:lockfile` तब विफल होता है जब लॉकफ़ाइल `package.json` से हट जाए या वह रूप खो दे।

## लाइसेंस

Apache-2.0. देखें [LICENSE](LICENSE).

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
