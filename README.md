# Dummy CV Form

Full-stack CV builder application — Vue 3 frontend + Node.js/Express backend + PostgreSQL.

## Prerequisites

- Node.js 18+
- PostgreSQL running locally on port `5432`

## Database Setup

```sql
CREATE DATABASE dummy_cv;
```

## Backend

```bash
cd backend
cp .env.example .env
# Edit DATABASE_URL in .env

npm install
npm run migrate
npm run dev
```

API runs at `http://localhost:8080`

## Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173` (proxies `/api` and `/app` to backend).

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/profile/:profileCode` | Get profile |
| POST | `/api/profile` | Create profile → `{ profileCode }` |
| PUT | `/api/profile/:profileCode` | Update profile |
| PUT | `/api/photo/:profileCode` | Upload photo (base64) |
| GET | `/api/photo/:profileCode` | Download photo |
| DELETE | `/api/photo/:profileCode` | Delete photo |
| GET/PUT | `/api/working-experience/:profileCode` | Professional summary |
| GET/POST/DELETE | `/api/employment/:profileCode` | Employment history |
| GET/POST/DELETE | `/api/education/:profileCode` | Education |
| GET/POST/DELETE | `/api/skill/:profileCode` | Skills |

See Postman collection for example payloads and responses.

## Project Structure

```
bpjs-tk/
├── backend/     # Express + PostgreSQL API (port 8080)
├── frontend/    # Vue 3 + Vite + Pinia (port 5173)
└── README.md
```
