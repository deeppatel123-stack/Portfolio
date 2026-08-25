# Deep Patel — Portfolio

Full-stack developer portfolio with a **Node.js/Express REST API** backend connected to **MongoDB Atlas** and a **React + Vite + Tailwind CSS + Framer Motion** frontend.

## Project Structure

```
├── frontend/          React + Vite + Tailwind CSS
├── backend/           Express + Mongoose REST API
├── .gitignore
└── README.md
```

## Frontend

Built with React 18, Vite, Tailwind CSS and Framer Motion.

### Frontend setup

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

### Frontend environment variables

Create `frontend/.env` (optional — defaults to localhost):

```
VITE_API_URL=http://localhost:5000/api
```

See `frontend/.env.example`.

### Deploy to GitHub Pages

```bash
cd frontend
npm run deploy   # builds and publishes to gh-pages branch
```

## Backend

REST API built with Node.js, Express and Mongoose, connected to MongoDB Atlas.

### Backend setup

```bash
cd backend
npm install
cp .env.example .env   # add your MongoDB Atlas URI
npm run dev            # http://localhost:5000
```

### Backend environment variables

Create `backend/.env`:

```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/portfolio?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

See `backend/.env.example`.

**Never commit `.env` — credentials are kept out of source control.**

### API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/projects` | List all projects (sorted by number) |
| GET | `/api/projects/:number` | Get a single project by number |
| POST | `/api/contact` | Submit a contact message |

#### POST /api/contact

```json
{ "name": "Your Name", "email": "you@example.com", "message": "Hello!" }
```

Response (201):

```json
{ "success": true, "message": "Message submitted successfully." }
```

Validation errors return 400 with `success: false`.

### Backend structure

```
backend/
├── config/db.js              MongoDB connection (Mongoose)
├── controllers/
│   ├── contactController.js  Contact form submission logic
│   └── projectController.js  Project listing logic
├── models/
│   ├── Contact.js            Contact schema (name, email, message)
│   └── Project.js            Project schema (name, description, technologies, etc.)
├── routes/
│   ├── contactRoutes.js      POST /api/contact
│   └── projectRoutes.js      GET /api/projects, GET /api/projects/:number
├── middleware/
│   └── errorHandler.js       Centralized error handling
├── data/projects.js          Seed data (7 projects)
├── server.js                 Express app entry point
├── .env.example
└── package.json
```

### How it works

- On first start, the server seeds 7 portfolio projects into MongoDB (if the collection is empty)
- Contact submissions are stored in the `contacts` collection with timestamps
- Projects are served from MongoDB in sorted order
- CORS is configured via `CLIENT_URL`

## Local development

Run both in separate terminals:

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

Frontend defaults to `http://localhost:5173`, backend to `http://localhost:5000`.

## Frontend sections

- Editorial identity-card hero with status badge and code workspace panel
- About: professional story + career metrics + education
- Selected Builds — project cards fetched from the backend API
- Skills — filterable technology grid with brand icons
- Experience timeline
- Achievement milestones
- Live GitHub Developer Timeline (GitHub API)
- ATS resume (`/resume.html`)
- Contact form — messages stored in MongoDB
- Light/dark theme, responsive, keyboard-accessible, SEO + JSON-LD

All personal details live in `frontend/src/data/site.js`.
