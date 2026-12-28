---
id: dom-bouwfysica-tree
title: Semantic Tree — Bouwfysica & Bouwkunde
domain: bouwfysica-bouwkunde
stam_links: [S1, S2, S3, S4, S5, S6, S7, S8]
mastery: 0
last_reviewed: 2026-12-28
next_review: 2026-12-31
---

# Semantic Tree: Bouwfysica & Bouwkunde

Bouwkunde gaat over krachten veilig naar de fundering leiden (`S1`, `S2`) met maakbare details (`S6`) binnen budget (`S3`). Bouwfysica gaat over het beheersen van **warmte (`S4`), vocht/lucht (`S8`) en geluid (`S7`)** door de gebouwschil.

## Dikke Takken

### A. Bouwfysica — Warmte, Vocht, Lucht & Geluid
| Tak | Rust op | Kernprobleem |
|---|---|---|
| **Warmtetransport & Schil** | `S4` | Geleiding ($\lambda$-waarde), warmteweerstand ($R = d/\lambda$), warmtedoorgang ($U$-waarde), thermische massa, koudebruggen (lineaire $\Psi$-waarde), zomerse oververhitting. |
| **Vochttransport & Condensatie** | `S4`, `S8` | Relatieve luchtvochtigheid, dauwpunt, dampdiffusie ($\mu$-waarde, $S_d$-waarde), inwendige condensatie (Glaser-methode), capillariteit en regendoorslag. |
| **Luchtdichtheid & Ventilatie** | `S4`, `S8` | Luchtlekken (convectief vochttransport is vaak 100× groter dan diffusie!), drukverschillen (wind & schoorsteeneffect), ventilatievoud, warmteterugwinning. |
| **Akoestiek & Geluid** | `S7` | Luchtgeluid vs. contactgeluid, massawet, massa-veer-massa systeem, flankerende transmissie, nagalmtijd. |

### B. Bouwkunde & Draagconstructies
| Tak | Rust op | Kernprobleem |
|---|---|---|
| **Draagstructuur & Stabiliteit** | `S1`, `S2` | Belastingen (eigen gewicht, nuttig, wind, sneeuw), krachtsafdracht naar fundering, stabiliteitswanden/windverbanden, knik en doorbuiging. |
| **Materialen in de Bouw** | `S2`, `S4`, `S5` | Beton (sterk in druk, zwak in trek → wapening), staal (hoge $E$, brandgevoelig), hout (anisotroop, vochtgevoelig, kruip), metselwerk, isolatiematerialen. |
| **Detaillering & Aansluitingen** | `S4`, `S6`, `S8` | Waar de meeste bouwschade ontstaat: kozijn-gevel, dakrand, fundering-vloer (waterkering, luchtdichting, thermische onderbreking en toleranties). |

### C. Bouwproces & Economie
| Tak | Rust op | Kernprobleem |
|---|---|---|
| **Prefab vs. Bouwplaats** | `S3`, `S6` | Tolerantiebeheersing in de fabriek vs. natte bouwplaats, faalkosten, faalrisico bij weersinvloeden. |
| **Bouwkosten & Exploitatielasten** | `S3`, `S4` | Stichtingskosten vs. Total Cost of Ownership (energie, onderhoud, levensduur). |

## Bladeren (Opzoeken zodra nodig)
- **Normen & Regelgeving:** Bbl (Besluit bouwwerken leefomgeving), Eurocodes (EN 1990 t/m 1999), NEN 1068 (thermische isolatie), NEN 2778 (vocht), NEN 5077 (geluid), BENG.
- **Software & Details:** Revit/BIM, AutoCAD, WUFI (hygrothermische simulatie), THERM (koudebruggen), RFEM/SCIA.
