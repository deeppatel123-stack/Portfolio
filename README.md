# Deep Patel — Portfolio

A premium, editorial-style developer portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

## Features

- Editorial identity-card hero with status badge and opening-statement copy
- About: concise professional story + "Career Snapshot" metrics + education timeline
- **Selected Builds** — featured SkillSync AI showcase with abstract product mockup + editorial project rows, each with a full case study modal (Problem / Solution / Architecture / Features / What I Built / GitHub)
- Typographic technology stack — a horizontal technology wall, no cards or percentages
- Experience timeline and large typographic achievement milestones (Top 75 / Top 100 / 36 Hours)
- **Live GitHub Developer Timeline** — one unified analytics panel computed from the GitHub API: year timeline (real activity years), contributions, current/longest streak, peak day, top month and first activity. No hardcoded numbers.
- One-page ATS-friendly resume (`/resume.html`) — print-to-PDF via browser
- Light/dark theme (persisted), subtle motion with `prefers-reduced-motion` support
- Responsive, keyboard-accessible, SEO + Open Graph + JSON-LD structured data

## Getting started

```bash
cd frontend
npm install
npm run dev
```

## Deploy to GitHub Pages

```bash
cd frontend
npm run deploy   # builds and publishes to the gh-pages branch
```

## Project structure

```
frontend/src/
 ├── components/   # Navbar, Footer, ProjectModal, Reveal, SectionHeading
 ├── sections/     # Hero, About, Projects, Stack, Experience, Achievements, GitHub, Resume, Contact
 ├── data/         # site, projects, skills, experience, education, achievements
 ├── hooks/        # useTheme, useActiveSection, useCountUp
 └── App.jsx
```

All personal details (name, email, phone, GitHub/LinkedIn, resume link) live in
`frontend/src/data/site.js`. Project content lives in `frontend/src/data/projects.js`.
