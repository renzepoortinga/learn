---
id: dom-maakindustrie-tree
title: Semantic Tree — Maakindustrie & Staalbouw
domain: maakindustrie
stam_links: [S1, S2, S3, S4, S5, S6, S7]
mastery: 0
last_reviewed: 2026-12-28
next_review: 2026-12-31
---

# Semantic Tree: Maakindustrie & Staalbouw

Samengesteld uit de sterke punten van alle drie de mentor-analyses (formules + praktijkvuil + economische realiteit + epistemische toetsbaarheid). Alle takken verwijzen direct terug naar [`01-stam/README.md`](../../01-stam/README.md).

## Dikke Takken

### A. Engineering — Wat moet het zijn?
| Tak | Rust op | Kernprobleem & Praktijkvalkuilen |
|---|---|---|
| **Statica & Constructieleer** | `S1`, `S2` | Krachtenpad naar de grond, VLS, buigmomenten, knik, kip, excentriciteit. |
| **Verbindingstechniek (Bout & Las)** | `S1`, `S2`, `S5` | Afschuiving, stuik, voorspanning, wrijving vs. glijden. Wanneer is lassen *het probleem* i.p.v. de oplossing? |
| **Vermoeiing & Breuk** | `S2`, `S5` | S-N curves, kerfwerking bij lassen (waar constructies écht op bezwijken, ver onder de vloeigrens). |
| **Maakbaar Ontwerpen (DFM)** | Alles | Welk onderdeel kan weg? Minimaliseren van lasvolume, toleranties en instelwerk. |

### B. Maken — Hoe krijgt het zijn vorm?
| Tak | Rust op | Kernprobleem & Praktijkvalkuilen |
|---|---|---|
| **Hijsen, Koppelen & Veiligheid** | `S1`, `S2` | Zwaartepunt in de praktijk (niet alleen op CAD), hijshoeken, dynamische schokbelasting, evenaar/spreider, tijdelijke stabiliteit. |
| **Thermisch Snijden** | `S4`, `S5`, `S6` | Laser/plasma/autogeen: snijspleet (kerf), hardingsranden (martensiet bij nabewerking/lassen), invloed van walshuid en roest. |
| **Zetten, Kanten & Walsen** | `S2`, `S5`, `S6` | Plastische vervorming, neutrale lijn (K-factor), terugvering (springback), minimale buigradius, **walsrichting** (scheuren bij buigen parallel aan walsrichting). |
| **Lassen** | `S4`, `S5` | Warmte-inbreng ($Q = \frac{\eta U I}{v}$), HAZ, langs- en dwarskrimp, restspanningen, waterstofscheuren ($C_{\text{eq}}$), walshuid/olie/vocht, lasvolgorde. |
| **Warmstoken & Richten** | `S2`, `S4`, `S5` | Gecontroleerd stuiken (lokaal verhitten tegen koud materiaal) + krimp bij afkoeling. Mechanisch vs. thermisch richten. |
| **CNC-Verspanen** | `S2`, `S6`, `S7` | Snijkrachten, $v_c$, voeding $f$, spaanvorming, opspanstijfheid (chatter), thermische drift van machine en werkstuk. |
| **Meten & Geometrie** | `S6` | GD&T, referentievlakken (datums), temperatuurinvloed op grote constructies, meetonzekerheid. |

### C. Systeem — Hoe maak je het herhaalbaar?
| Tak | Rust op | Kernprobleem & Praktijkvalkuilen |
|---|---|---|
| **Procesflow & Bottlenecks** | `S3`, `S6` | Doorlooptijd, WIP, wachttijden, omsteltijd, hal-lay-out (kraanbewegingen). Een uur winst buiten de bottleneck is een illusie. |
| **Mallen & Opspanning** | `S1`, `S4`, `S6` | Positioneren en repeteerbaarheid zonder krimpspanningen op te sluiten of het onderdeel vast te lassen in de mal. |
| **Robotisering & Automatisering** | `S3`, `S6`, `S7` | **Musks 5-stappen algoritme** (1. Eisen ter discussie → 2. Schrappen → 3. Vereenvoudigen/stabiliseren → 4. Versnellen → 5. Automatiseren). Herhaal- vs. absolute nauwkeurigheid, blindheid voor slecht voorwerk (sensoren vs. procesbeheersing vóór de robot), echte terugverdientijd incl. programmeer-/omsteltijd. |

### D. Ondernemen — Waarom betaalt iemand ervoor?
| Tak | Rust op | Kernprobleem & Praktijkvalkuilen |
|---|---|---|
| **Kostprijs & Idiot Index** | `S3` | Materiaal, directe uren, machine-uurtarief, overhead, afkeur/herstel (COPQ). Hoge Idiot Index is een zoeklamp, geen automatisch bewijs van verspilling. |
| **Verkoop, Prijs & Macht** | `S3` | Welk probleem los je op? Leveranciersmacht, klantmacht, switching costs, marge vs. complexiteit. |
| **Cashflow & Contractrisico** | `S3`, `S6` | Wie financiert het onderhanden werk? Betalingstermijnen, meerwerk, aansprakelijkheid, leveringsboetes. |
| **Mensen & Incentives** | `S3` | Welk gedrag beloon je werkelijk in de hal? |
| **Leverage** | `S3` | Standaardisatie, herhaalbare producten, software/calculatie, kapitaal en B2B-reputatie. |

## Bladeren (Opzoeken zodra nodig)
- **Normen:** EN 1993 (Eurocode 3), EN 1090 (EXC1–EXC4), EN 10025, ISO 3834, ISO 5817, ISO 9606, WPS/WPQR, ISO 13920, ISO 2768, ISO 1101, CE / ISO 12100 / ISO 10218, WLL-tabellen.
- **Software & Details:** SolidWorks/Inventor/Tekla, CAM, nesting, ERP, offline robotprogrammering (ABB/Fanuc/Kuka), FEA/FEM (nooit gebruiken zonder voorafgaande handberekening).
