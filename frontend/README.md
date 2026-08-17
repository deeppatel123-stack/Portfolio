# Deep Patel — Developer Portfolio

A premium, dark-first developer portfolio built with React, Vite, Tailwind CSS and Framer
Motion. Signature feature: an interactive terminal ("Developer Command Center") in the hero
that responds to real commands (`about`, `skills`, `projects`, `experience`, `contact`, `whoami`,
`stack`, `status`, `help`, `clear`).

## 1. Install

Requires Node.js 18+.

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Opens at `http://localhost:5173`.

## 3. Build for production

```bash
npm run build
```

Output is written to `dist/`. Preview the production build locally with:

```bash
npm run preview
```

## 4. Deploy

Any static host works since this is a Vite SPA.

**Vercel**
```bash
npm i -g vercel
vercel
```
Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

**Netlify**
- Build command: `npm run build`
- Publish directory: `dist`

**GitHub Pages**
- Build with `npm run build`, then deploy the `dist/` folder using `gh-pages` or the
  "Deploy from a branch" setting pointed at `dist`.

## 5. Where to add your real links

Everything below is a placeholder — search for these before publishing:

| What | File | Notes |
|---|---|---|
| GitHub URL | `src/components/Contact.jsx`, `src/components/Footer.jsx` | Replace `https://github.com/` |
| LinkedIn URL | `src/components/Contact.jsx`, `src/components/Footer.jsx` | Replace `https://linkedin.com/` |
| Email address | `src/components/Contact.jsx`, `src/components/Footer.jsx` | Replace `deep.patel@example.com` |
| Resume file | `public/resume.pdf` | Add your actual PDF at this path — the Hero, Contact and Footer all link to `/resume.pdf` |
| GitHub username (for live stats) | `src/components/GitHubActivity.jsx` | Set `GITHUB_USERNAME` to enable the live contribution/repo cards; leave blank to keep the static fallback |
| Contact form endpoint | `src/components/Contact.jsx` | Set `CONTACT_ENDPOINT` to a real backend/email service (e.g. Formspree, a serverless function) — until set, the form validates but shows a "not connected yet" message instead of silently pretending to send |
| Project live demo / GitHub links | `src/data/projects.js` | Each project has `links.demo` and `links.github` set to `#` — replace with real URLs |
| Site domain (SEO) | `index.html` | Update `og:url`, `canonical` and `og:image` once you have a real domain |

## 6. Project structure

```
src/
├── components/       # All UI sections
├── data/              # Content: projects.js, skills.js, experience.js
├── hooks/             # useTheme, useActiveSection
├── App.jsx
├── main.jsx
└── index.css
```

Content lives in `src/data/` separate from UI components — update your projects, skills or
experience there without touching component code.

## 7. Notes

- Dark mode is the primary theme; light mode is available via the toggle in the navbar and
  persists in `localStorage`.
- Respects `prefers-reduced-motion`.
- The custom cursor only activates on fine-pointer (desktop) devices.
- No fabricated GitHub stats, testimonials, or achievements are included — the GitHub section
  shows a clean static fallback until you connect a real username.
