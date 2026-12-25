# SkillBridge AI – Your Smart Career Companion

**Tagline:** *Discover Your Potential. Build Your Skills. Shape Your Future.*

A complete, modern, responsive student career development platform built with a clean navy blue, white, and purple SaaS design system. It combines career exploration, a transparent rule-based career assessment, curated skill development, interactive learning roadmaps, portfolio project briefs, internship preparation resources, a live resume builder with real PDF export, and an interactive student dashboard in one unified experience.

## Quick Start

Zero build step or package installation is required:

1. Double-click `index.html` to open it directly in any modern browser, **or**
2. Serve locally with Python (optional):
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Modules Included

1. **Homepage** — Hero with bespoke layered visual, live-synced progress previews, metrics ribbon, and 4-step workflow.
2. **AI Career Explorer** — 6 career tracks (AI & ML, Web Development, Data Science, Cybersecurity, Software Engineering, Cloud Computing) with category filters, search, and detailed career modals.
3. **AI Career Assessment (Demo)** — 8-question interactive questionnaire using a transparent rule-based weighted scoring system (no live AI API connected), producing ranked matches with clear point breakdowns.
4. **Skill Development Hub** — 7 core skills (Python, SQL & Databases, DSA, HTML/CSS/JS, AI, ML, Data Analytics) with official free learning links and progress tracking.
5. **Personalized Learning Roadmaps** — Interactive track selector including the full **Python Developer Roadmap** (*Programming Fundamentals → Python Basics → Data Structures → Database Connectivity → Practical Projects → Portfolio Development*), sub-task checklists, and live radial completion rings.
6. **Project Hub** — 8 practical project briefs (including AI Chatbot, Personal Portfolio Website, Student Management System, Weather Application, Data Analytics Dashboard, and ML Prediction Model) with architecture plans, deliverables, and one-click resume import.
7. **Internship & Career Hub** — Sample opportunity listings (clearly marked demo), internship search checklist, interactive technical & behavioral Q&A flashcards, and copyable outreach email templates.
8. **Resume Builder** — Tabbed editor with live preview (Modern Navy/Purple and Classic Minimal ATS templates), readiness score hints, project import, and a pure-JS vector PDF 1.4 downloader plus clean print stylesheet.
9. **Student Dashboard** — Live-synced KPI cards, interactive weekly activity bar chart, radial readiness ring, active skills tracker, completed projects, saved sample roles, and dynamically generated next steps.
10. **About Us & Contact** — Mission overview, honest Demo vs Live AI transparency table, and a fully validated contact form saving submissions locally in demo mode.

## Project Structure

```text
skillbridge-ai/
├── index.html
├── README.md
├── css/
│   ├── design-system.css
│   ├── layout.css
│   └── components.css
└── js/
    ├── icons.js
    ├── data.js
    ├── store.js
    ├── charts.js
    ├── pdf.js
    ├── views-core.js
    ├── views-growth.js
    ├── views-workspace.js
    └── app.js
```

## Transparency Note

- **No external AI API is connected:** The career assessment uses a transparent client-side rule-based weighted scoring engine.
- **Sample internship listings & dashboard metrics** are clearly labeled as demo data for student exploration.
- **All progress, resume edits, and demo contact submissions** persist exclusively in your browser's `localStorage`.
