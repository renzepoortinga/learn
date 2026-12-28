# Learn — Persoonlijke First-Principles Leeromgeving

Een versiebeheerde kennis- en simulatieomgeving voor **Maakindustrie & Staalbouw**, **Scheepsbouw**, **Bouwfysica & Bouwkunde** en **Boeken**, gebouwd rond één gedeelde natuurkundige en economische stam.

## Waarom deze IT-structuur? (GitHub + Markdown + lichte index)

1. **Markdown + YAML frontmatter als Single Source of Truth:** Leesbaar voor jou (in GitHub, VS Code of Obsidian) én direct bewerkbaar door AI-agents (Gemini, Antigravity, Claude). Geen vendor lock-in.
2. **Git als denkhistorie:** Elke commit legt vast hoe jouw mentale modellen en foutcorrecties zich ontwikkelen.
3. **Geen zware database (nog):** Volgens Musks algoritme vereenvoudig je eerst voordat je automatiseert. In plaats van een losse database die je dubbel moet onderhouden, genereert [`scripts/status.py`](scripts/status.py) direct uit de Markdown-bestanden een overzicht van je voortgang en herhaal-wachtrij. Zodra de bibliotheek groeit (bijv. 100+ boekhoofdstukken of PDF's), kan daar eenvoudig een SQLite-index of vector-search bovenop worden gelegd.

## Mappenstructuur

```text
learn/
├── README.md                          # Dit overzicht
├── AGENTS.md                          # Strikte gedragsregels voor elke AI-mentor
├── GEMINI.md                          # Directe context-instructies voor Gemini
├── 00-systeem/
│   ├── curriculum.md                  # Gestructureerde cursus (Modules 0–13 met Gates)
│   ├── analyse-drie-mentoren.md       # Vergelijking & synthese van Gemini, Claude en Grok
│   ├── leermethode.md                 # Popper/Deutsch, Musk, Naval & mastery-niveaus
│   └── templates/                     # Vaste formats voor boeken, concepten en simulaties
├── 01-stam/
│   └── README.md                      # De Universele Stam (S1–S8) met formules en toetsvragen
├── 02-domeinen/
│   ├── maakindustrie/                 # Staal, lassen, CNC, hijsen, robotica, ondernemen
│   ├── scheepsbouw/                   # Hydrostatica, stabiliteit, rompconstructie, werf
│   └── bouwfysica-bouwkunde/          # Warmte, vocht, akoestiek, draagconstructies
├── 03-boeken/
│   └── README.md                      # Boekenplank & workflow voor het verwerken van boeken
├── 04-voortgang/
│   ├── mastery-log.md                 # Jouw actuele niveau per stam-principe (0–4)
│   └── error-log.md                   # Popper's Foutenlogboek (ontkrachte hypotheses)
└── scripts/
    └── status.py                      # Leest frontmatter uit en toont voortgang & openstaande toetsen
```

## Hoe je deze omgeving gebruikt

1. **Start een leersessie met een AI (Gemini / Antigravity / Claude):** Verwijs naar `AGENTS.md` (of open deze repo direct in je AI-omgeving).
2. **Stam & Simulaties:** Kies een tak uit `02-domeinen/` en doorloop een praktijkcasus. Formuleer altijd eerst zelf een hypothese (*conjecture*) voordat de AI kritiek levert.
3. **Boeken toevoegen:** Zet je aantekeningen of boekextracties in `03-boeken/` via [`00-systeem/templates/boek-template.md`](00-systeem/templates/boek-template.md) en koppel elk boek expliciet aan de stam (`S1`–`S8`).
4. **Voortgang meten:** Draai `python3 scripts/status.py` om te zien welke principes nog op niveau 0–1 staan of aan herhaling toe zijn.
