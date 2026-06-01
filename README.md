# GitHub Study Guide

Interactive quiz and reference materials for GitHub basics, GitHub Actions, security terms, and GH-600 agentic AI concepts.

## Live Study Page

After GitHub Pages is enabled, the study guide will be available at:

https://divinsky.github.io/github-study-guide/

## What Is Included

- Test-style quiz questions with instant explanations.
- Flashcard review mode.
- Domain filters for GitHub Basics, Workflow, Actions, Security, and GH-600 Agents.
- Missed-question drilling.
- Companion glossary/reference in `docs/reference.md`.

## Local Use

Open `docs/index.html` in a browser, or serve the folder with any static server.

```bash
cd docs
python -m http.server 8000
```

Then open:

http://127.0.0.1:8000

## Files

- `docs/index.html`: study guide page.
- `docs/styles.css`: page styling.
- `docs/app.js`: quiz logic and question bank.
- `docs/reference.md`: glossary/reference.

