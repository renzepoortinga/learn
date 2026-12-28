#!/usr/bin/env python3
"""Lichtgewicht voortgangs- en herhaaltracker voor de `learn` repository.

Leest YAML frontmatter uit alle Markdown-bestanden (zonder externe packages)
en toont een overzicht per domein, mastery-niveau en herhaal-wachtrij.
"""

from __future__ import annotations

import datetime as dt
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
EXCLUDE_DIRS = {".git", "templates", "__pycache__", "_bronnen"}


def parse_frontmatter(path: Path) -> dict[str, str] | None:
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---\n"):
        return None
    end = text.find("\n---\n", 4)
    if end == -1:
        return None
    raw = text[4:end]
    data: dict[str, str] = {}
    for line in raw.splitlines():
        if ":" not in line:
            continue
        key, val = line.split(":", 1)
        data[key.strip()] = val.strip().strip('"').strip("'")
    return data


def collect_notes() -> list[tuple[Path, dict[str, str]]]:
    notes: list[tuple[Path, dict[str, str]]] = []
    for md in sorted(ROOT.rglob("*.md")):
        if any(part in EXCLUDE_DIRS for part in md.parts):
            continue
        fm = parse_frontmatter(md)
        if fm and "id" in fm:
            notes.append((md.relative_to(ROOT), fm))
    return notes


def main() -> int:
    today = dt.date.today()
    notes = collect_notes()
    if not notes:
        print("Geen genoteerde leerbestanden met frontmatter gevonden.")
        return 0

    due: list[tuple[Path, dict[str, str]]] = []
    print(f"=== LEARN STATUS ({today.isoformat()}) ===\n")
    print(f"{'Domein':<22} {'Mastery':<8} {'Volgende toets':<14} {'Titel'}")
    print("-" * 80)

    for rel, fm in notes:
        domain = fm.get("domain", "-")
        mastery = fm.get("mastery", "?")
        next_rev = fm.get("next_review", "-")
        title = fm.get("title", str(rel))
        print(f"{domain:<22} {mastery:<8} {next_rev:<14} {title}")

        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", next_rev):
            rev_date = dt.date.fromisoformat(next_rev)
            if rev_date <= today:
                due.append((rel, fm))

    print("\n=== HERHAAL-WACHTRIJ (VANDAAG OF OVERDUE) ===")
    if not due:
        print("Niets overdue. Tijd om een nieuwe simulatie of boekhoofdstuk te starten.")
    else:
        for rel, fm in due:
            print(f"- [{fm.get('next_review')}] {fm.get('title')} ({rel})")

    return 0


if __name__ == "__main__":
    sys.exit(main())
