# Deep Patel — Portfolio

A premium "digital product engineer" portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

## Features

- Editorial "Software Lab" design system — charcoal / warm white / electric mint + violet
- Hero with live **Engineering Snapshot** system map (React → Node/Express → MongoDB, Django → ML, Spring Boot → REST APIs)
- Engineering Profile with animated "At a glance" stats and education timeline
- Selected Builds — featured showcase + editorial rows, each with a full **case study modal** (Problem / Solution / Architecture / Features / What I built)
- Interactive Technology Stack (grouped modules, no fake percentages)
- Premium experience timeline and hackathon milestone cards
- **Live GitHub section** — real data from the GitHub REST API: profile stats, an 8-week public activity heatmap, language breakdown and selected repositories
- One-page ATS-friendly resume (`/resume.html`) — print-to-PDF via browser
- Light/dark theme, scroll progress, subtle motion with `prefers-reduced-motion` support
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
 ├── components/   # Navbar, Footer, Modal, Reveal, SectionHeading, CustomCursor
 ├── sections/     # Hero, Profile, Projects, Stack, Experience, Achievements, GitHub, Resume, Contact
 ├── data/         # site, projects, skills, experience, education, achievements
 ├── hooks/        # useTheme, useActiveSection, useCountUp
 └── App.jsx
```

All personal details (name, email, phone, GitHub/LinkedIn, resume link) live in
`frontend/src/data/site.js`. Project content lives in `frontend/src/data/projects.js`.
