---
id: stam-overzicht
title: De Universele Stam (S1–S8)
domain: stam
stam_links: [S1, S2, S3, S4, S5, S6, S7, S8]
mastery: 0
last_reviewed: 2026-12-28
next_review: 2026-12-31
---

# De Universele Stam (`S1`–`S8`)

Dit zijn de onwrikbare fundamenten waar **Maakindustrie**, **Scheepsbouw** én **Bouwfysica/Bouwkunde** allemaal op rusten. Normen, software en machines veranderen; deze wetten niet.

Kun je de **toetsvraag** bij een stam-principe niet uit het hoofd en vanuit first principles uitleggen, dan zit daar een gat in je fundament.

| ID | Fundament | Kernwetten & Formules | Waar het terugkomt | Toetsvraag |
|---|---|---|---|---|
| **S1** | **Evenwicht & Krachtenleer** | $\sum F = 0$, $\sum M = 0$, vrijlichaamsschema (VLS), zwaartepunt, krachtenpad, wrijving ($F_w = \mu N$), hijshoek ($F_{\text{strop}} = \frac{F_{\text{last}}}{2\cos\alpha}$) | Statica, hijsen, opspanmallen, scheepsstabiliteit (G vs. B), funderingen | Waarom explodeert de kracht in een hijsketting als de hoek vlakker wordt, terwijl het gewicht van de last gelijk blijft? |
| **S2** | **Spanning, Stijfheid & Stabiliteit** | $\sigma = \frac{F}{A}$, $\sigma = E \cdot \varepsilon$, buiging ($\sigma = \frac{M \cdot y}{I}$), knik (Euler: $F_k = \frac{\pi^2 E I}{L_k^2}$), kip, vloeigrens $R_e$, treksterkte $R_m$ | Balken, frames, rompsterkte (langssterkte/spanten), vloeren, kolommen | Je stalen ligger buigt te veel door. Helpt het om S355 te kiezen in plaats van S235? Leg uit waarom wel of niet. |
| **S3** | **Geld, Schaarste & Systemen** | Cashflow vs. winst, Idiot Index ($\frac{\text{eindprijs}}{\text{grondstofprijs}}$), Theory of Constraints (bottleneck), opportuniteitskosten, contractrisico, incentives, ROIC, leverage | Kostprijs, offertes, werfplanning, bouwbudget, automatisering | Kun je op papier winst maken en toch failliet gaan? En waarom bewijst een hoge Idiot Index niet automatisch verspilling? |
| **S4** | **Warmte, Uitzetting & Krimp** | $Q = m c \Delta T$, $\Delta L = \alpha L_0 \Delta T$, geleiding ($q = -\lambda \frac{\Delta T}{d}$), convectie, straling, verhinderde uitzetting (stuiken), laswarmte ($Q = \frac{\eta U I}{v}$) | Lassen, warmstoken/richten, thermisch snijden, koudebruggen, isolatie ($R_c$, $U$-waarde) | Waarom wordt een stalen balk *korter* aan de kant die je lokaal roodheet hebt gestookt? |
| **S5** | **Materiaalgedrag & Degradatie** | IJzer-koolstofdiagram (ferriet, perliet, austeniet, martensiet), afkoelsnelheid, $C_{\text{eq}}$, taaiheid vs. hardheid, vermoeiing (S-N curve), corrosie (galvanisch/elektrochemisch), hout/beton/composiet | Staalkeuze, waterstofscheuren, snijrandharding, scheepscorrosie, betonrot | Waarom kan een sterker staal (hogere vloeigrens) in een gelaste constructie of schip een *slechtere* keuze zijn? |
| **S6** | **Variatie, Geometrie & Meten** | Spreiding, tolerantieketens (stack-up), datums/referentievlakken, GD&T, meetonzekerheid, thermische meetfout (10 m staal × 10 °C ≈ 1,2 mm) | CNC, zetten, mallen, robotlassen, scheepssectie-aansluiting, prefab bouw | Vijf losse onderdelen vallen allemaal keurig binnen hun tekeningtolerantie. Waarom past de samenstelling toch niet? |
| **S7** | **Energie, Beweging & Trillingen** | $P = F \cdot v$, $P = T \cdot \omega$, arbeid, rendement, massatraagheid, eigenfrequentie ($f_0 = \frac{1}{2\pi}\sqrt{\frac{k}{m}}$), resonantie, demping | CNC-verspanen (chatter), robotdynamica, scheepsvoortstuwing, akoestiek/geluidsisolatie | Waar blijft de elektrische energie van een freesmotor tijdens het verspanen, en wat veroorzaakt *chatter*? |
| **S8** | **Vloeistoffen, Gassen & Transport** | Archimedes ($F_A = \rho g V$), hydrostatische druk ($p = \rho g h$), Bernoulli, stromingsweerstand ($F_D = \frac{1}{2}\rho v^2 C_D A$), dampdiffusie, dauwpunt, capillariteit | Scheepsdrijfvermogen, weerstand & stabiliteit, vochttransport, condensatie, ventilatie | Waarom ontstaat er condensatie *in* een geïsoleerde gevelconstructie als de dampremmende laag aan de verkeerde kant zit? |

## Prioritering (Leervolgorde)

1. **`S1` + `S2` (Evenwicht & Stijfheid/Sterkte):** Zonder krachtenpad en materiaalstijfheid kun je geen constructie, hijsklus of schip veilig beoordelen.
2. **`S3` (Geld & Schaarste):** Loopt vanaf dag 1 mee in elk technisch probleem. Engineering zonder economie is een dure hobby.
3. **`S4` + `S5` (Warmte & Materiaalgedrag):** De grootste bron van margeverlies in de staalbouw (kromtrekken/herstel) én de kern van bouwfysica (warmtetransport).
4. **`S6` (Variatie & Meten):** De brug tussen papier en praktijk — en de absolute voorwaarde voor prefab en robotica.
5. **`S8` (Vloeistoffen, Gassen & Transport):** De sleutel voor scheepsbouw (hydrostatica/weerstand) en bouwfysica (vocht/lucht).
6. **`S7` (Energie & Trillingen):** Verspaning, voortstuwing, robotdynamica en akoestiek.
