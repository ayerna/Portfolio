# Gladwin Benjamin — Portfolio

Static site, no build step: `index.html` (content + theme), `enhancements.css`,
`enhancements.js` (animations and interactive components), `404.html`.
Deployed on Vercel from this repo.

## Updating manually maintained data

All editable data lives in `PORTFOLIO_DATA` at the top of `enhancements.js`:

- **Availability pill**: edit `availability.label` (and `status: "unavailable"` for a red dot).
- **Resumes**: six role-tailored PDFs live in `resumes/` (Software Engineering,
  AI/ML, Full-Stack, Cloud/DevOps, Data Analytics, SAP), listed in
  `resume.roles`. `resume.pdf` at the root is the Software Engineering default.
  Rebuild them with `build_resumes.py` (needs reportlab).
- **GitHub dashboard**: edit the `repos` array. The contribution calendar is
  sample layout data (seeded pattern), clearly labelled on the page — it is not
  live GitHub activity and there is no GitHub API call.
- **Tech stack map**: edit `techStack` (category, description, related project titles).
  Project titles must match the card headings exactly for case-study links to work.
- **Journey timeline**: edit `timeline` (when, title, detail).
- **Case studies**: edit `caseStudies`, keyed by exact project title. Missing
  sections are omitted rather than invented.
- **Assistant answers**: edit `assistRules` keyword lists and responses.
  It is a scripted, offline helper — no AI model, no API.

Dark/light mode is the original implementation in `index.html`
(`data-theme` attribute, `gb-theme` in localStorage). New components use the
same CSS variables, so both themes work without extra code.
