---
id: sys-leermethode
title: De Leermethode (Popper, Musk, Naval)
domain: systeem
stam_links: [S1, S2, S3, S4, S5, S6, S7, S8]
mastery: 1
last_reviewed: 2026-12-28
next_review: 2027-01-28
---

# De Leermethode

Kennis ontstaat niet door passief lezen of samenvattingen verzamelen. Kennis ontstaat alleen door een hypothese te formuleren, die genadeloos te laten testen, en je mentale model bij te stellen zodra het breekt.

## 1. Kernprincipes

- **Karl Popper & David Deutsch (Conjecture & Criticism):**
  - Elke leersessie begint met *jouw* gok/hypothese (*conjecture*), nooit met het antwoord van de AI.
  - Elke fout die wordt ontdekt gaat naar [`04-voortgang/error-log.md`](../04-voortgang/error-log.md). Een ontkrachte hypothese is geen falen, maar de enige echte manier waarop kennis groeit.
- **Elon Musk (First Principles, Semantic Tree, Idiot Index, 5-Stappen Algoritme):**
  - Hang geen bladeren (normen, software, vuistregels) op zonder stam (`S1`–`S8`).
  - Gebruik de Idiot Index als zoeklamp: waar zit het verschil tussen grondstofprijs en eindprijs, en is dat verspilling of gerechtvaardigde complexiteit/precisie?
  - Automatiseer pas nadat eisen zijn geschrapt en het proces stabiel is.
- **Naval Ravikant (Foundational Knowledge, Specific Knowledge, Leverage):**
  - Investeer 80% van je leertijd in tijdloze fundamenten (`01-stam/`).
  - Bouw *specific knowledge* op het snijvlak van domeinen (bijv. staalconstructie + scheepsbouw + commerciële kostprijs).

## 2. Mastery-niveaus (0 t/m 4)

Gebruik deze schaal in YAML frontmatter en `04-voortgang/mastery-log.md`:

| Niveau | Betekenis | Bewijsvereiste |
|---|---|---|
| **0** | Onbekend | Nog niet bestudeerd. |
| **1** | Herkend | Gelezen of besproken, maar nog niet zelfstandig toegepast. |
| **2** | Begrepen | Kan het principe uit het hoofd uitleggen én de toetsvraag foutloos beantwoorden. |
| **3** | Toegepast | Zelfstandig en correct toegepast in een rommelige simulatie of boekcasus. |
| **4** | Praktijkgetoetst | Getoetst in de echte wereld (werkplaats, werf, bouwplaats of financieel model). |

## 3. Spaced Repetition (Herhaling)

Zet bij elk bestand `last_reviewed` en `next_review` in de frontmatter. Richtlijn voor intervallen:
- Niveau 1 → herhaal na **3 dagen**
- Niveau 2 → herhaal na **14 dagen**
- Niveau 3 → herhaal na **45 dagen**
- Niveau 4 → herhaal na **180 dagen**

Draai `python3 scripts/status.py` om direct te zien welke onderwerpen vandaag aan herhaling toe zijn.
