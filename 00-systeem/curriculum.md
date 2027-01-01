---
id: sys-curriculum
title: First-Principles Curriculum (Modules 0–13)
domain: systeem
stam_links: [S1, S2, S3, S4, S5, S6, S7, S8]
mastery: 0
last_reviewed: 2026-12-28
next_review: 2026-12-31
---

# First-Principles Curriculum — Vanaf 0 in de Productiehal (Modules 0–13)

**Startpunt:** Je bent een man van 30, gedropt in een echte staal- en maakproductiehal zonder enige voorkennis van wiskunde, mechanica, statica of dynamica.
**Einddoel:** Alle fundamentele kennis om dit bedrijf van de grond af tot een succes te maken — met vijf petten die je allemaal leert dragen:
1. **De Maker (Werkvloer):** Zelf meten, hijsen, zagen, lassen en voelen wat staal en gereedschap doen.
2. **De Productieleider:** Doorstroming, bottlenecks, planning, omsteltijden en foutkosten in de hal.
3. **De Engineer:** Wiskunde, statica, dynamica, materialen en warmte — nooit als droge schoolformule, maar als gereedschap om echte halproblemen op te lossen.
4. **De Directeur:** Cashflow, kostprijs, offertes, contractrisico en kapitaalallocatie.
5. **De Ondernemer:** Systemen bouwen, schalen, automatiseren (pas als het klopt) en langetermijnwaarde creëren.

> **Harde regel (Karl Popper & David Deutsch):**
> - **Geen voorkennis vereist, wél zelf denken.** We beginnen nooit met enge formules. We beginnen met een écht probleem in de hal (met beeld, animatie en grafiek).
> - **Probleem → Hypothese (*Conjecture*) → Kritiek (*Criticism*) → Betere verklaring.** Jij geeft eerst je eigen verklaring in gewone mensentaal. Pas als we de fysica echt snappen, vertalen we het naar simpele wiskunde.
> - **Gate:** Een module is pas afgerond als je het principe zonder hulp kunt uitleggen en toepassen. Elke ontkrachte aanname gaat naar [`04-voortgang/error-log.md`](../04-voortgang/error-log.md).

## Hoe elke les werkt (vast 4-stappen ritme)

1. **De Hal-Situatie (Beeld & Animatie):** Je ziet en voelt een concreet probleem op de werkvloer, zonder jargon.
2. **Conjecture (Jouw gok):** Jij geeft eerst je eigen verklaring of beslissing in gewone taal.
3. **Criticism & First-Principles Kern:** We testen jouw gok genadeloos tegen natuurwetten, simpele rekenvoorbeelden en harde euro's — gekoppeld aan de Universele Stam (`S1`–`S8`).
4. **Praktijk & Gate-check:** Je past het toe op een nieuw probleem (als maker, engineer én ondernemer). Pas bij foutloze toepassing gaat je niveau in [`04-voortgang/mastery-log.md`](../04-voortgang/mastery-log.md) omhoog.

---

## Fase 0 — Nulmeting (Startpunt)

| Module | Onderwerp | Stam | Doel | Status |
|---|---|---|---|---|
| **M0** | **Diagnostische Nulmeting** | `S1`, `S2`, `S3`, `S4` | 4 korte kernvragen uit het hoofd om te zien waar je écht staat en waar blinde vlekken zitten. | `[ ]` Open |

---

## Deel 1 — De Universele Stam (Verplicht voor alle 3 domeinen)

| Module | Onderwerp | Stam | Praktijkcasus | Gate (Wanneer afgerond?) | Status |
|---|---|---|---|---|---|
| **M1** | **Evenwicht, VLS & Krachtenpad** | `S1` | Scenario A: De scheve last (hijsen zonder bekend zwaartepunt) | Zelfstandig VLS tekenen, zwaartepunt schatten en hijshoekkracht ($F_{\text{strop}}$) berekenen. | `[ ]` |
| **M2** | **Spanning, Stijfheid, Buiging & Knik** | `S2` | Doorbuigende ligger + slanke drukstaf in een frame | Sterkte ($R_e$) vs. stijfheid ($E \cdot I$) scherp scheiden en Euler-knik herkennen. | `[ ]` |
| **M3** | **Geld, Cashflow, Idiot Index & Bottlenecks** | `S3` | Winstgevende spoedorder met cashkrapte + hal-bottleneck | Kostprijs, cashflow-gat, bottleneck en Idiot Index (incl. nuance) correct doorrekenen. | `[ ]` |
| **M4** | **Warmte, Uitzetting, Krimp & Geleiding** | `S4` | Scenario B: 14 mm kromme kokerligger + koudebrug in gevel | Verhinderde uitzetting (stuiken), krimpvolgorde en $R_c$/$U$-waarde uit first principles afleiden. | `[ ]` |
| **M5** | **Materiaalgedrag, Metallurgie, Vermoeiing & Corrosie** | `S5` | Koude scheur bij S460-las + galvanische corrosie op romp | IJzer-koolstof, $C_{\text{eq}}$, martensiet, S-N vermoeiing en corrosiepaar uitleggen. | `[ ]` |
| **M6** | **Variatie, Tolerantieketens, GD&T & Meten** | `S6` | Vijf "goede" delen passen niet + 12 m frame in koude hal | Tolerantie-stack-up berekenen, datums kiezen en thermische meetfout kwantificeren. | `[ ]` |
| **M7** | **Vloeistoffen, Gassen & Transport** | `S8` | Schip met vrij vloeistofoppervlak + condensatie in geïsoleerd dak | Archimedes/$GM$-stabiliteit en dauwpunt/dampdiffusie ($S_d$-waarde) correct toepassen. | `[ ]` |
| **M8** | **Energie, Vermogen, Beweging & Trillingen** | `S7` | CNC-chatter bij slank werkstuk + contactgeluid in vloer | Vermogensbalans ($P = F \cdot v$) en eigenfrequentie ($f_0$) gebruiken om trillingen op te lossen. | `[ ]` |

---

## Deel 2 — Domein-Specialisaties (De Dikke Takken)

| Module | Domein & Onderwerp | Rust op | Praktijkcasus | Gate (Wanneer afgerond?) | Status |
|---|---|---|---|---|---|
| **M9** | **Maakindustrie: Bewerken & Maken** (Snijden, zetten, lassen, warmstoken, CNC) | `S2`, `S4`, `S5`, `S6`, `S7` | Complete productievolgorde bepalen voor een gelast & nabewerkt machineframe | Foutloze bewerkingsvolgorde zonder hardingsrand-, walsrichting- of krimpvalkuilen. | `[ ]` |
| **M10** | **Maakindustrie: Systeem, Mallen & Robotica** | `S1`, `S3`, `S4`, `S6`, `S7` | Scenario C: De verleidelijke lasrobot (investeringsbeslissing + malontwerp) | Musks 5-stappen algoritme en echte terugverdientijd (incl. voorwerk/omstellen) doorrekenen. | `[ ]` |
| **M11** | **Scheepsbouw: Stabiliteit, Romp & Werf** | `S1`, `S2`, `S3`, `S5`, `S8` | Ontwerp- en werfreview van een stalen werkschip (hogging/sagging, $GM$, sectiekoppeling) | Zelfstandig stabiliteitsrisico, langssterkte en dok-bottleneck identificeren. | `[ ]` |
| **M12** | **Bouwfysica & Bouwkunde: Schil, Draagstructuur & Details** | `S1`, `S2`, `S3`, `S4`, `S7`, `S8` | Audit van een gevel-dak-kozijn aansluiting met vocht-, koudebrug- en geluidsklachten | Alle vier faalmechanismen (warmte, damp/lucht, constructie, geluid) opsporen en herontwerpen. | `[ ]` |

---

## Deel 3 — Eindexamen (Integrale Ondernemerscasus)

| Module | Onderwerp | Rust op | Doel | Status |
|---|---|---|---|---|
| **M13** | **De Integrale Casus** | `S1`–`S8` | Een groot multidisciplinair project (ontwerp + maakbaarheid + toleranties + offerte/contractrisico + cashflow + automatiseringskeuze) end-to-end verdedigen zonder kritische fouten. | `[ ]` |

---

## Boeken integreren tijdens de cursus

Je hoeft niet te wachten met boeken tot M13. Koppel elk boek dat je leest direct aan de actuele module via [`03-boeken/README.md`](../03-boeken/README.md) (bijv. *Structures* van J.E. Gordon tijdens M1–M2, *The Goal* van Goldratt tijdens M3).
