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
- **GitHub dashboard**: edit the `repos` array. Data is maintained by hand,
  no GitHub API is called.

- **Tech stack map**: edit `techStack` (category, description, related project titles).
  Project titles must match the card headings exactly for case-study links to work.
- **Journey timeline**: edit `timeline` (when, title, detail).
- **Case studies**: edit `caseStudies`, keyed by exact project title. Missing
  sections are omitted rather than invented.
- **AI assistant**: `api/chat.js` is a Vercel serverless function calling
  Groq (model `llama-3.1-8b-instant`, override with `GROQ_MODEL`). The key
  lives in the `GROQ_API_KEY` environment variable on Vercel, never in code.
  Edit the `PROFILE` text in `api/chat.js` to change what it knows, then
  redeploy. If the API is down or unconfigured, the panel falls back to the
  scripted `assistRules` answers in `enhancements.js`.
  It is a scripted, offline helper — no AI model, no API.

Dark/light mode is the original implementation in `index.html`
(`data-theme` attribute, `gb-theme` in localStorage). New components use the
same CSS variables, so both themes work without extra code.
