# Vidya Finder

A student portal for India: schools and colleges in every state, open admissions, state benefits, exams, scholarships, boards with phone and email, student rights, and study tools.

## Run it on your computer

The site is plain HTML, CSS and JavaScript. There is nothing to build.

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` by double-clicking will not load the school lists, because browsers block local data files.

## How it is hosted

GitHub Pages serves the `main` branch at https://students.trivionapps.com (set by the `CNAME` file). Every push to `main` updates the site in a minute or two. `.nojekyll` tells Pages to serve the files as they are.

GitHub Pages cannot run a server, so AI tools link to the version on Claude, and problem reports can be copied but not sent.

## Optional: run it with a server

The repository has a `Dockerfile`, so any Docker host works with no settings. Two extras are off until you add their settings on your host:

| Feature | Settings | Notes |
|---|---|---|
| AI answers, notes, mock tests, translation | `ANTHROPIC_API_KEY` | You pay for use. `AI_DAILY` limits questions a day (300 unless changed). `AI_MODEL` changes the model. |
| "Something wrong?" reports and school updates | `GITHUB_TOKEN`, `GITHUB_REPO` | Each report becomes an issue. Use a fine-grained token with only **Issues: read and write** on this repository. `GITHUB_REPO` looks like `name/vidya-finder`. |

Never put a key in a file here. Without these settings the site still works: AI tools say they are not available, and reports can be copied.

## Automatic jobs on GitHub

- **Unpack an uploaded update:** drop a zip named `vidya-finder*.zip` on the upload page and it is unpacked for you.
- **Daily date check:** every morning, `tools/watch.py` reads the official sites and opens an issue if something about admissions or dates is new. A person must check it and edit `content.js`. Some government sites block GitHub, so not every site is covered.

## Files

| File | What it holds |
|---|---|
| `index.html` | Page structure and all styles |
| `app.js` | Search, filters, school directory, admissions, page routing |
| `content.js` | Admissions, exams, state benefits, boards, rights |
| `guides.js`, `plusdata.js` | Guides and data for the study tools |
| `tools.js`, `plus.js`, `extra.js` | Study, money, career, parent, teacher and support tools |
| `coursedata.js`, `courses.js` | Course guide: 165 courses, streams, PhD, rules, charts and compare |
| `host.js`, `server.js`, `sw.js` | Downloads, AI, reports, offline use and installing on your own website |
| `shell.js`, `live.js`, `land.js`, `mapdata.js` | Menu, search, home page and maps |
| `data/` | Schools and colleges, one file for each state |

## Updating admissions

Edit the `ADM` list at the top of `content.js`. Each entry has an opening date `o`, a closing date `c`, the student's current class `cl`, and a state `st` (or `All`). The open, soon and closed labels update by themselves from today's date.

## Updating courses

Each course is one line in `coursedata.js`. The line at the top of the file explains the order. Fees and pay are rough guides, not official figures.

## Data

- School list: 31,649 CBSE schools from CBSE's list of 23 November 2025, via [cbse-schools-data](https://github.com/anburocky3/cbse-schools-data) (MIT). Phone numbers, facilities and all 2,341 ICSE schools come from the 2018 directory (CC BY-SA). School type for newer schools is worked out from the affiliation number. Principals' names were left out on purpose.
- PIN locations: [pincode-lat-long](https://www.npmjs.com/package/pincode-lat-long) (ISC), with unlikely points removed.
- JEE closing ranks: JoSAA 2025, Round 6, via [deetnuts](https://github.com/kewonit/deetnuts).
- College list: 2020.
- Map: CC BY 4.0.
- Admission dates: checked on 29 December 2026. Always confirm on the official website before applying.

Keep the credits shown on the site if you reuse the data.
