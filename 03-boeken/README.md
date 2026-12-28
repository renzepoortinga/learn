---
id: boeken-index
title: Boekenplank & Leesworkflow
domain: boeken
stam_links: [S1, S2, S3, S4, S5, S6, S7, S8]
mastery: 0
last_reviewed: 2026-12-28
next_review: 2027-01-28
---

# Boekenplank & Workflow

## Hoe zet je boeken in deze omgeving?

**Belangrijke IT-regel:** Zet **geen grote ruwe PDF's of EPUB's** direct in Git (dat blaast de repository op en maakt diffs onbruikbaar).
- **Wel in Git (`03-boeken/<slug>/`):** Jouw eigen aantekeningen, first-principles extracties, hoofdstuk-toetsvragen en casussen in Markdown (via [`00-systeem/templates/boek-template.md`](../00-systeem/templates/boek-template.md)).
- **Ruwe bestanden (PDF/EPUB):** Bewaar je lokaal of in Google Drive (optioneel in een `.gitignore`-map `03-boeken/_bronnen/` als je ze lokaal met een AI wilt laten lezen zonder ze te committen).

## Hoe leer je samen met Gemini / Antigravity uit een boek?

1. Maak per boek een bestand `03-boeken/<auteur-titel>.md` aan vanuit de template.
2. Upload een hoofdstuk of plak een passage/vraag in je AI-sessie.
3. Laat de AI **niet** alleen samenvatten, maar vraag:
   - *"Koppel dit hoofdstuk aan `S1`–`S8`, stel mij 3 lastige first-principles toetsvragen, en geef een praktijkcasus waar de theorie uit dit hoofdstuk faalt."*
4. Sla je eigen antwoorden en ontkrachte aannames op in het boekbestand en `04-voortgang/error-log.md`.

## Aanbevolen klassiekers per domein (Startlijst)

| Boek | Domein | Gekoppelde Stam | Status |
|---|---|---|---|
| *The Goal* — Eliyahu Goldratt | Maakindustrie / Bottlenecks | `S3` | Te lezen |
| *Structures: Or Why Things Don't Fall Down* — J.E. Gordon | Constructieleer / Materiaalkunde | `S1`, `S2`, `S5` | Te lezen |
| *The Beginning of Infinity* — David Deutsch | Epistemologie / Leermethode | Systeem | Te lezen |
| *Principles of Naval Architecture* / *Basic Ship Theory* — Rawson & Tupper | Scheepsbouw | `S1`, `S2`, `S7`, `S8` | Te lezen |
| *Bouwfysica* — A.C. van der Linden (of *Building Science* — Straube) | Bouwfysica | `S4`, `S7`, `S8` | Te lezen |
