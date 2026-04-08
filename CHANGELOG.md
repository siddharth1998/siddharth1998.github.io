# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

---

## [1.1.0] — 2026-04-08

### Added
- **`Makefile`** — developer shortcuts: `make serve`, `make deploy`, `make push`, `make status`
- **`CHANGELOG.md`** — this file; tracks all notable changes per release

### Changed
- **`README.md`** — full rewrite from placeholder to complete documentation including tech stack, project structure tree, dev/deploy instructions, and git remote/branch reference tables
- **`sections/projects.html`** — section title renamed from "Selected Projects" to "Projects"

---

## [1.0.0] — 2026-04-08

### Added
- **Section partials** under `sections/` — each page section is its own HTML file:
  - `hero.html` — name, typewriter tagline, and contact links
  - `about.html` — About Me paragraph
  - `skills.html` — categorized skill tag cards
  - `experience.html` — timeline skeleton, populated from JSON
  - `projects.html` — project card grid, populated from JSON
  - `publications.html` — publications list
  - `contact.html` — mailto and LinkedIn links
  - `terminal.html` — interactive Termynal terminal block
- **JSON data files** under `data/` for all structured content:
  - `experience.json` — work experience entries (Openstream, Stevens, Paytm)
  - `projects.json` — featured project descriptions and metadata
  - `skills.json` — six skill categories with individual tags
- **`main.js`** — dynamic section loader and JSON-driven card renderers (experience timeline, project grid, skill tags)
- **`spec.txt`** — career coach and writer versions of portfolio content, used as the source of truth for copy
- **`plan.txt`** — recorded implementation plan for the modularization effort
- **`assets/`** directory — ready for logos and icons

### Changed
- **`index.html`** — reduced to a lightweight shell containing only the nav, section mount points, and script/style imports
- **`main.css`** — consolidated all global and per-section styles (previously inline in `index.html`)

### Architecture
Moved from a single monolithic `index.html` to a no-framework, no-build-tool component architecture:
- Section HTML is loaded at runtime via `fetch()` in `main.js`
- Dynamic content (experience, projects, skills) is rendered from JSON data files
- `termynal.css` / `termynal.js` remain untouched as a third-party dependency
