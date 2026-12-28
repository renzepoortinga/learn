---
id: sys-analyse-drie-mentoren
title: Analyse van de drie AI-mentoren (Gemini, Claude, Grok)
domain: systeem
stam_links: [S1, S2, S3, S4, S5, S6, S7]
mastery: 2
last_reviewed: 2026-12-28
next_review: 2027-01-28
---

# Analyse: Gemini vs. Claude vs. Grok

Een nuchtere first-principles beoordeling van de drie reacties op het mentor-prompt, en wat we meenemen in de architectuur van `learn`.

## 1. Vergelijkingstabel

| Criterium | Gemini (1e bericht) | Claude (2e bericht) | Grok (3e bericht) |
|---|---|---|---|
| **Gedragsregel 1 (geen meebewegen)** | Zwak: nam het prompt onkritisch over ("alle kennis volledig doorgronden"). | **Sterkst:** schoot direct 3 gaten in het prompt zelf (Popper, scheve scope, simulatie ≠ werkelijkheid). | Matig: strakke toon, maar geen echte kritiek op de opzet van de gebruiker. |
| **Technische diepgang (fysica & hal)** | **Sterkst:** concrete formules ($Q$, $\Delta L$, $F_{\text{strop}}$), K-factor, walsrichting, 10m staal × 10°C = 1,2 mm, Musks 5-stappen algoritme. | Goed, maar compacter; minder expliciete werkplaatsfysica en formules. | Praktisch (walshuid, roest, olie, wanneer lassen het probleem is), maar weinig kwantitatief. |
| **Ondernemerschap & economie** | Sterk op fabriekseconomie (Idiot Index, ToC, cashflow, ROIC), maar mist commercie & mensen. | **Sterkst:** voegt verkoop, contractrisico en mensen/incentives toe + nuanceert Idiot Index terecht. | Sterk op leveranciersmacht, switching costs en leverage, maar oppervlakkiger uitgewerkt. |
| **Pedagogische structuur** | Duidelijke hiërarchie, maar geen ID's, geen toetsvragen en geen nulmeting. | **Sterkst:** genummerde stam (`S1`–`S7`), directe toetsvragen, koppeling tak → stam, en nulmeting (S355-vraag). | Eenvoudige lijst, maar zwakke koppeling en passieve afsluiting ("kies maar iets"). |

## 2. De belangrijkste blind spots over alle drie heen

1. **Alleen gefocust op staal/maakindustrie:** Voor jouw bredere doel (**scheepsbouw** en **bouwfysica/bouwkunde**) ontbreekt in alle drie één cruciaal stam-principe: **Vloeistofmechanica, gassen & transportverschijnselen** (opwaartse kracht/Archimedes, hydrostatische druk, dampdiffusie, luchtstroming, capillariteit).
2. **Geen opslag- en herhalingsmechanisme:** Een losse chat vergeet je gemaakte fouten zodra je een nieuwe sessie opent. Zonder een vast **Foutenlogboek (`error-log.md`)** en **Mastery-tracker** blijft Popper's foutcorrectie niet hangen.

## 3. Synthese voor `learn`

We combineren de sterkste elementen van alle drie en repareren de blind spots:
- **Van Claude:** De genummerde stam (`S1`–`S8`), toetsvragen per fundament, epistemische eerlijkheid, de brede ondernemersscope (verkoop, contracten, mensen) en de verplichte nulmeting vóór simulaties.
- **Van Gemini:** De kwantitatieve formules, vuistregels, werkplaatsfysica en Musks 5-stappen algoritme.
- **Van Grok:** De aandacht voor praktijkvuil (walshuid, restspanning, leveranciersmacht) en de vraag wanneer een techniek *niet* de oplossing is.
- **Nieuw toegevoegd:** Stam-principe **`S8` (Vloeistoffen, Gassen & Transport)** zodat Maakindustrie, Scheepsbouw en Bouwfysica allemaal op dezelfde stam rusten.
