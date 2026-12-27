# UHF Engineering: Complete Mastery Roadmap

A static website for a six-level UHF engineering curriculum. It covers electromagnetic theory, RFIC and semiconductor design, RF control interfaces, wireless protocols, propagation, antennas, RF safety, verification, and research topics.

## Status

- Chapters 1–135 are in the site. Chapters 1–55 are a drafted curriculum (js/chapters-01-55.js, js/details/01-55.js) written without the original 55-chapter list. Replace them if you have that list.
- Chapters 56–135 are in js/roadmap-data.js with descriptions, reading lists, and search links in js/details/*.js.

## Structure

- `index.html`: single-page app shell.
- `js/roadmap-data.js`: all curriculum data (levels, chapters, mastery requirements, audit, references).
- `js/app.js`: renders the data. Routes use the URL hash: `#/`, `#/level/1` to `#/level/6`, `#/chapters`, `#/chapter/<n>`, `#/audit`, `#/resources`.
- `css/style.css`: layout and styling.

No build step or dependencies are needed.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing content

Each chapter has `no`, `title`, `levels` (`[lowest, highest]`), `track`, `priority` (`"Critical"`, `"High"`, or `null`), `items`, and an optional `note`.

## Mastery criterion

A major chapter is complete when it shows evidence for all six requirements: theory, mathematics, design, simulation, measurement, and verification. The site shows these on the overview and on each chapter page.

## Notes

This is a study guide. Verify design values against datasheets, simulation, and measurement. The reference links point to publisher home pages. Check current standard revisions before relying on them.

