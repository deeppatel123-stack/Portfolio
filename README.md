# Deep Patel — Portfolio

Modern, terminal-inspired developer portfolio built with **React + Vite + Tailwind CSS**.

## Features

- Interactive terminal hero (`help`, `about`, `projects`, `contact`…)
- Live GitHub integration (profile stats + real repos via GitHub REST API)
- Light / dark theme with system preference detection
- Editorial section design with watermark numbers & gradient accents
- Stats strip, typewriter role, scroll progress bar, animated aurora blobs
- Print-ready, ATS-friendly one-page resume (`/resume.html` → Ctrl+P → Save as PDF)

## Getting started

```bash
cd frontend
npm install
npm run dev
```

## Deploy to GitHub Pages

```bash
cd frontend
npm run deploy   # builds and publishes to gh-pages branch
```

## Configure

All personal details (name, email, phone, GitHub/LinkedIn, resume link) live in
`frontend/src/data/site.js`.
