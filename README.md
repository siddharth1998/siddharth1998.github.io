# Portfolio — Siddharth Jain

Personal portfolio website for **Siddharth Jain**, an Applied AI Engineer specializing in LLM systems, intelligent automation, and scalable cloud infrastructure.

**Live site:** [siddharth1998.github.io](https://siddharth1998.github.io)
**Source repo:** [github.com/siddharth1998/portfolio](https://github.com/siddharth1998/portfolio)

---

## Tech Stack

- Vanilla HTML, CSS, JavaScript — no framework, no build tool
- Section partials loaded dynamically via `fetch()` in `main.js`
- Dynamic content (experience, projects, skills) rendered from JSON data files
- [Termynal](https://github.com/ines/termynal) for the interactive terminal animation

---

## Project Structure

```
index.html              Shell — nav, section mount points, script/style imports
main.css                All styles (global + per-section)
main.js                 Section loader + JSON-driven card renderers
termynal.css / .js      Third-party terminal animation (untouched)
CHANGELOG.md            Release history

sections/               HTML partials, one per page section
  hero.html
  about.html
  skills.html
  experience.html
  projects.html
  publications.html
  contact.html
  terminal.html

data/                   JSON data files for dynamic content
  experience.json
  projects.json
  skills.json

assets/                 Icons and images
```

---

## Development

> Requires Python 3 and `make`. On Windows, run inside Git Bash or WSL.

```bash
make serve      # Start dev server at http://localhost:8047
make status     # Git status
make push       # Push current branch to origin
make deploy     # Deploy to production (GitHub Pages)
```

Or run commands directly:

```bash
# Dev server
python -m http.server 8047

# Deploy to prod
git push prod main
```

---

## Git Setup

| Remote   | URL                                           | Purpose              |
|----------|-----------------------------------------------|----------------------|
| `origin` | github.com/siddharth1998/portfolio            | Source / development |
| `prod`   | github.com/siddharth1998/siddharth1998.github.io | GitHub Pages (live)  |

| Branch      | Purpose                        |
|-------------|--------------------------------|
| `main`      | Stable branch, deploys to prod |
| `minimalist`| Active development branch      |

---

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the full release history.

