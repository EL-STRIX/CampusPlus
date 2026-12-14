# CampusPlus Setup & Deployment Guide

Local development, database seeding, test verification, and CI/CD configuration for the CampusPlus monorepo.

## Prerequisites

- **Node.js** `v18+` or `v20` LTS (CI runs Node 20)
- **npm** `v9+` or `v10+`
- **PostgreSQL** `v14+` (CI runs `postgres:15`)
- **Git**

---

## Local Setup

### 1. Clone and Install Dependencies

Install workspace packages for `backend`, `student-app`, and `admin-app` from the repository root:

```bash
git clone <your-repo-url>
cd Campusplus
npm install
```

### 2. Create the PostgreSQL Database

Open `psql -U postgres` and create the local development role and database matching [`backend/.env.example`](backend/.env.example):

```sql
CREATE USER campusplus WITH PASSWORD 'localdevpassword';
CREATE DATABASE campusplus_dev OWNER campusplus;
```

### 3. Configure Environment Variables

Copy the example env file in each workspace:

```bash
cp backend/.env.example backend/.env
cp student-app/.env.example student-app/.env
cp admin-app/.env.example admin-app/.env
```

#### Backend (`backend/.env`)

| Variable | Default / Example | Notes |
|---|---|---|
| `NODE_ENV` | `development` | Set to `production` when deploying |
| `PORT` | `5000` | API listen port |
| `DATABASE_URL` | `postgresql://campusplus:localdevpassword@localhost:5432/campusplus_dev` | PostgreSQL connection URI |
| `JWT_SECRET` | `replace_with_a_strong_random_256_bit_secret` | Required in `production`; server throws on startup if unset or left as the dev default |
| `JWT_EXPIRY` | `8h` | JWT expiration duration |
| `UPLOAD_DIR` | `./uploads` | Local directory for uploaded evidence photos |
| `MAX_UPLOAD_SIZE_MB` | `5` | Maximum image size per upload |
| `RATE_LIMIT_WINDOW_MINUTES` | `60` | Report submission rate-limit window |
| `RATE_LIMIT_MAX_REQUESTS` | `10` | Max report submissions per IP per window |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://localhost:5174` | Comma-separated frontend origins allowed in production |
| `CAMPUS_TIMEZONE` | `Asia/Kolkata` | Optional timezone string (default `Asia/Kolkata`) |

#### Frontends (`student-app/.env` and `admin-app/.env`)

| Variable | Default | Notes |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:5000/api/v1` | Base URL for backend API requests |

### 4. Run Migrations and Seed Data

Apply Prisma migrations:

```bash
cd backend
npx prisma migrate deploy
```

Choose the seed script matching your needs (see [`backend/package.json`](backend/package.json)):

```bash
# Seed dev admin (admin / admin123), departments, streams, buildings, and rooms (resets tables first)
npm run seed:dev

# Optional: add sample hardware fault reports
npm run seed:reports
```

Additional targeted seed scripts in `backend/`:

- `npm run seed:reference` — seeds only campus reference data (`departments`, `streams`, `buildings`, `rooms`).
- `npm run seed:admin` — provisions or updates an admin interactively (or via `ADMIN_USERNAME` and `ADMIN_PASSWORD` env vars).

### 5. Start Development Servers

Run each workspace in a separate terminal from the project root:

```bash
npm run dev:backend   # http://localhost:5000 (health check: /health)
npm run dev:student   # http://localhost:5173
npm run dev:admin     # http://localhost:5174
```

Default seeded dev admin credentials (when using `seed:dev` or non-interactive `seed:admin`):

- **Username:** `admin`
- **Password:** `admin123`

Change the password immediately after logging into `/profile` in any shared or deployed instance.

---

## Verification Commands

Run from the repository root:

```bash
npm run lint           # ESLint across backend, student-app, and admin-app
npm test               # All Jest (backend) + Vitest (student-app, admin-app) tests
npm run build:student  # Vite production build -> student-app/dist/
npm run build:admin    # Vite production build -> admin-app/dist/
```

Individual package test shortcuts:

```bash
npm run test:backend
npm run test:student
npm run test:admin
```

---

## Production & CI/CD

### GitHub Actions Workflows

Three workflows under `.github/workflows/` run on `push`, `pull_request`, and `workflow_dispatch`:

- [`backend-deploy.yml`](.github/workflows/backend-deploy.yml) — spins up `postgres:15`, runs `prisma migrate deploy`, seeds admin auth data, runs ESLint + Jest, and on **git tag pushes** runs production migrations and triggers a Render deploy hook.
- [`student-app-deploy.yml`](.github/workflows/student-app-deploy.yml) — lints, tests, and builds `student-app`, then uploads `student-app/dist/` as a release artifact on **git tag pushes**.
- [`admin-app-deploy.yml`](.github/workflows/admin-app-deploy.yml) — lints, tests, and builds `admin-app`, then uploads `admin-app/dist/` as a release artifact on **git tag pushes**.

Configure these GitHub repository settings to enable tag-based release jobs:

| Scope | Name | Purpose |
|---|---|---|
| Secret | `PRODUCTION_DATABASE_URL` | PostgreSQL connection string for production `prisma migrate deploy` |
| Secret | `RENDER_DEPLOY_HOOK_URL` | Optional deploy webhook triggered after migrations pass |
| Variable | `VITE_API_BASE_URL` | Public backend API base URL baked into tagged frontend builds |

### Hosting Notes

- **Backend:** Build with `npm ci && npx prisma generate && npx prisma migrate deploy`, start with `npm start` (`node src/server.js`), set a strong `JWT_SECRET`, configure `CORS_ALLOWED_ORIGINS` with your deployed frontend URLs, and mount persistent disk storage for `UPLOAD_DIR` (`./uploads`) if deploying on ephemeral containers.
- **Frontends (`student-app`, `admin-app`):** Static Vite SPAs (`npm run build` -> `dist/`). Configure host SPA rewrites so unknown paths fall back to `/index.html` (Vercel rewrite to `/index.html`, Netlify `/* /index.html 200`, or Nginx `try_files $uri $uri/ /index.html`).
