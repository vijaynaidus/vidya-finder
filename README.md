# Vidya Finder

A student portal for India: schools and colleges in every state, open admissions, state benefits, exams, scholarships, boards with phone and email, student rights, and study tools.

## Run it on your computer

The site is plain HTML, CSS and JavaScript. There is nothing to build.

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` by double-clicking will not load the school lists, because browsers block local data files.

## What only works inside Claude

The Claude-powered tools (Ask Claude, notes, doubt solver, mock tests, coach, translation) use features that Claude provides to a hosted artifact. On any other host they will not work without your own backend. Downloads and voice typing may also behave differently.

## Files

| File | What it holds |
|---|---|
| `index.html` | Page structure and all styles |
| `app.js` | Search, filters, school directory, admissions, page routing |
| `content.js` | Admissions, exams, state benefits, boards, rights |
| `guides.js`, `plusdata.js` | Guides and data for the study tools |
| `tools.js`, `plus.js` | Study, money, career and support tools |
| `shell.js`, `live.js`, `land.js`, `mapdata.js` | Menu, search, home page and maps |
| `data/` | Schools and colleges, one file for each state |

## Updating admissions

Edit the `ADM` list at the top of `content.js`. Each entry has an opening date `o`, a closing date `c`, the student's current class `cl`, and a state `st` (or `All`). The open, soon and closed labels update by themselves from today's date.

## Data

- School list: 2018 CBSE and ICSE directory, CC BY-SA. Some phone numbers have changed and newer schools are missing.
- College list: 2020.
- Map: CC BY 4.0.
- Admission dates: checked on 29 December 2026. Always confirm on the official website before applying.

Keep the credits shown on the site if you reuse the data.
