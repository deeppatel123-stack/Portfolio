# Deep Patel — Portfolio

Full-stack developer portfolio with **React + Vite** frontend on Vercel and **Node.js + Express + MongoDB Atlas** backend on Render.

## Architecture

```
Vercel (Frontend)          Render (Backend API)         MongoDB Atlas
React + Vite               Express.js                   portfolio DB
    │                           │                            │
    └──── VITE_API_URL ────────>│──── MONGODB_URI ──────────>│
                                │                            │
                                └──── Resend ───────────────>│ Email
                                                             │
                                                    pateldeep2037@gmail.com
```

## Project structure

```
├── frontend/          React + Vite + Tailwind CSS
│   ├── src/lib/api.js        Centralized API client
│   ├── src/sections/         Hero, About, Projects, Skills, Experience, GitHub, Contact
│   ├── src/data/             site, projects, skills, experience, education, achievements
│   └── vercel.json           Vercel rewrite rules
│
├── backend/           Express + Mongoose REST API
│   ├── config/db.js          MongoDB Atlas connection
│   ├── controllers/          contactController, projectController
│   ├── models/               Contact, Project (Mongoose)
│   ├── routes/               contactRoutes, projectRoutes
│   ├── services/email.js     Resend email service
│   ├── middleware/            errorHandler
│   ├── data/projects.js      Seed data (7 projects)
│   └── server.js             Express entry point
│
├── render.yaml        Render deployment config
└── README.md
```

## Local development

```bash
# Backend
cd backend
npm install
cp .env.example .env          # add your MongoDB + Resend credentials
npm run dev                   # http://localhost:5000

# Frontend (separate terminal)
cd frontend
npm install
cp .env.example .env
npm run dev                   # http://localhost:5173
```

## Environment variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port (Render sets this automatically) | `5000` |
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/portfolio` |
| `CLIENT_URL` | Allowed frontend origin (CORS) | `http://localhost:5173` |
| `RESEND_API_KEY` | Resend API key for email | `re_xxxxxxxx` |
| `MAIL_FROM` | Sender email (must be verified in Resend) | `onboarding@resend.dev` |
| `MAIL_TO` | Where contact form emails are sent | `pateldeep2037@gmail.com` |
| `NODE_ENV` | `development` or `production` | `production` |

See `backend/.env.example`.

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

See `frontend/.env.example`.

**Never commit `.env` files.** Credentials are in `.gitignore`.

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/projects` | All projects (sorted by number) |
| GET | `/api/projects/:number` | Single project by number |
| POST | `/api/contact` | Submit contact form |

### POST /api/contact

```json
{ "name": "Your Name", "email": "you@example.com", "message": "Hello!" }
```

Validates input, saves to `portfolio.contacts`, sends notification email via Resend.

## Deploy to Render (Backend)

1. Push to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Settings:
   - **Root directory:** `backend`
   - **Build command:** `npm install`
   - **Start command:** `node server.js`
5. Add environment variables (from `backend/.env`):
   - `MONGODB_URI` — your Atlas connection string with `/portfolio`
   - `CLIENT_URL` — your Vercel frontend URL (set after frontend deploy)
   - `RESEND_API_KEY` — your Resend API key
   - `MAIL_FROM` — your verified sender email
   - `MAIL_TO` — `pateldeep2037@gmail.com`
   - `NODE_ENV` — `production`
6. Deploy → copy the Render URL (e.g. `https://deep-portfolio-api.onrender.com`)

### MongoDB Atlas network access

In MongoDB Atlas → Network Access → add `0.0.0.0/0` (allow all) so Render can connect. Or add Render's outbound IP range.

## Deploy to Vercel (Frontend)

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Settings:
   - **Framework:** Vite
   - **Root directory:** `frontend`
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Add environment variable:
   - `VITE_API_URL` → `https://YOUR-RENDER-URL.onrender.com/api`
5. Deploy → copy the Vercel URL

## Post-deployment

After both are deployed:

1. Go back to Render → update `CLIENT_URL` to your Vercel URL
2. Redeploy the backend
3. Visit your Vercel site and test:
   - Projects load from MongoDB
   - Contact form submits and sends email
   - All sections render correctly

## Production testing

```
GET  /api/health          → {"success":true,"message":"Backend is running"}
GET  /api/projects        → {"success":true,"count":7,"data":[...]}
POST /api/contact         → {"success":true,"message":"Message sent successfully."}
```

Email should arrive at `pateldeep2037@gmail.com` with the visitor's message and Reply-To set to their email.

## What's included

- Editorial hero with code workspace panel
- About with career metrics and education
- 7 project cards (fetched from MongoDB API)
- Filterable skills grid (31 technologies with brand icons)
- Experience timeline
- Achievement milestones
- Live GitHub developer timeline (public GitHub API)
- ATS resume (`/resume.html`)
- Contact form → MongoDB + email notification
- Light/dark theme, responsive, keyboard-accessible, SEO + JSON-LD
