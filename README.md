# CampusPlus — Campus Hardware Fault Reporting & Tracking Platform

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B%20%7C%20v20%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-v14%2B-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-v5.18-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![React](https://img.shields.io/badge/React-v18.3-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)

**CampusPlus** is a full-stack personal project for reporting and tracking campus classroom and laboratory hardware faults. Students submit issues without logging in using live camera evidence, duplicate reports on tagged devices merge automatically, and facilities admins triage repairs through a protected operations dashboard.

---

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Tech Stack](#tech-stack)
- [Core Features](#core-features)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [REST API Reference](#rest-api-reference)
- [Testing & Verification](#testing--verification)
- [Documentation](#documentation)
- [License](#license)

---

## Architecture Overview

```text
+-------------------------------------------------------------------------------+
|                                CLIENT LAYER                                   |
|   Student App (:5173)                    Admin App (:5174)                    |
|   • Zero-login fault filing              • Dashboard & SLA queue              |
|   • Live camera capture & tracking       • Report triage, merge & profile     |
+-------------------+--------------------------------------+--------------------+
                    | Public REST                          | Bearer JWT
                    v                                      v
+-------------------------------------------------------------------------------+
|                           BACKEND API (:5000, Express)                        |
|   Helmet • CORS • Pino Logging • Zod Validation • Rate Limiters • Multer      |
|   Transactional Deduplication Engine (pg_advisory_xact_lock + Needs Review)   |
+---------------------------------------+---------------------------------------+
                                        | Prisma ORM
                                        v
+-------------------------------------------------------------------------------+
|                       PostgreSQL + Local Upload Storage                       |
|   reports • report_reporters • report_status_history • admins • ref tables    |
+-------------------------------------------------------------------------------+
```

For request pipelines, schema details, and transaction locking behavior, see [`ARCHITECTURE.md`](ARCHITECTURE.md).

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Backend API** | Node.js, Express 4, Zod, Multer, Pino, Helmet, `express-rate-limit` |
| **Database & ORM** | PostgreSQL, Prisma ORM (`prisma/schema.prisma`) |
| **Authentication** | `jsonwebtoken` (`HS256`), `bcrypt` (cost factor `12`) |
| **Frontends** | React 18, React Router, Vite, TailwindCSS (`student-app`, `admin-app`) |
| **Testing & Lint** | Jest, Supertest, Vitest, React Testing Library, ESLint, Prettier |
| **CI/CD** | GitHub Actions workflows (`.github/workflows/`) |

---

## Core Features

- **Zero-Login Fault Reporting (`/report`):** Live WebRTC camera evidence capture (`5` MB max JPEG/PNG/WebP), cascading Department -> Stream and Building -> Room selectors, and equipment selection.
- **Public Ticket Tracking (`/track`):** Look up any ticket by UUID, short prefix, or asset identifier to inspect repair progress (`open` -> `in_progress` -> `resolved` / `rejected`), photo evidence, and technician status history.
- **Concurrent Deduplication:** Active reports with a visible `deviceNumber` in the same room serialize via PostgreSQL advisory lock (`pg_advisory_xact_lock`), increment `reportCount`, and append the reporter record to the existing ticket.
- **Needs Review & Ticket Merging:** Reports without visible asset tags are flagged (`possibleDuplicate: true`) with same-room `suggestedMatchIds` so admins can verify and merge them into an existing ticket or keep them separate.
- **Admin Operations Console:** Protected `/login`, metrics dashboard, filterable reports table, detail view with immutable `ReportStatusHistory`, review queue, and password management (`/profile`).

---

## Project Structure

```text
Campusplus/
├── .github/workflows/        # CI/CD workflows (backend, student-app, admin-app)
├── backend/
│   ├── prisma/               # schema.prisma, migrations/, seedReports.js
│   ├── src/
│   │   ├── config/           # env validation & Prisma client
│   │   ├── controllers/      # reports, reference, auth, admin handlers
│   │   ├── db/seeds/         # dev, admin, and reference data seeders
│   │   ├── middleware/       # auth, upload, rateLimit, validate, error
│   │   ├── routes/           # /api/v1 route modules
│   │   ├── services/         # duplicateMatching, upload, auth logic
│   │   ├── utils/            # logger utilities
│   │   ├── validators/       # Zod schemas
│   │   ├── app.js
│   │   └── server.js
│   └── uploads/              # Local image evidence storage
├── student-app/              # Public student SPA (port 5173)
│   └── src/                  # api/, components/, constants/, pages/, utils/
└── admin-app/                # Admin operations SPA (port 5174)
    └── src/                  # api/, components/, context/, pages/, utils/
```

---

## Quick Start

Full prerequisites, environment variable reference tables, seeding scripts, and deployment/CI instructions live in [`SETUP.md`](SETUP.md).

```bash
# 1. Install all monorepo workspace dependencies
npm install

# 2. Copy environment templates
cp backend/.env.example backend/.env
cp student-app/.env.example student-app/.env
cp admin-app/.env.example admin-app/.env

# 3. Run Prisma migrations and seed dev data (requires PostgreSQL running)
cd backend
npx prisma migrate deploy
npm run seed:dev
cd ..

# 4. Start apps in three terminals
npm run dev:backend   # http://localhost:5000 (health: /health)
npm run dev:student   # http://localhost:5173
npm run dev:admin     # http://localhost:5174
```

**Default dev admin credentials** (created by `npm run seed:dev`):

- **Username:** `admin`
- **Password:** `admin123`

Change this password via `/profile` in any deployed environment.

---

## REST API Reference

### Public & Student Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Service and PostgreSQL connectivity check |
| `GET` | `/api/v1` | API version and status banner |
| `GET` | `/api/v1/departments` | List departments and cascading streams |
| `GET` | `/api/v1/buildings` | List campus buildings and rooms |
| `POST` | `/api/v1/reports` | Submit fault report with `photo` (`multipart/form-data`) |
| `GET` | `/api/v1/reports/track/:id` | Public ticket lookup (also available at `/api/v1/reports/:id`) |

### Admin Endpoints (`Authorization: Bearer <token>`)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/admin/login` | Authenticate admin credentials and issue JWT |
| `POST` | `/api/v1/admin/logout` | Authenticated admin logout acknowledgement |
| `GET` | `/api/v1/admin/dashboard-summary` | Ticket status totals and queue metrics |
| `GET` | `/api/v1/admin/reports` | Filterable report list (`status`, building, room, search) |
| `GET` | `/api/v1/admin/reports/:id` | Full ticket details, reporters, and audit trail |
| `PATCH` | `/api/v1/admin/reports/:id/status` | Transition status (`open`, `in_progress`, `resolved`, `rejected`) |
| `GET` | `/api/v1/admin/reports/needs-review` | Flagged untagged reports with room match candidates |
| `POST` | `/api/v1/admin/reports/:id/merge` | Merge flagged report into a master ticket |
| `POST` | `/api/v1/admin/reports/:id/keep-separate` | Clear review flag and keep report standalone |
| `PATCH` | `/api/v1/admin/profile/password` | Update signed-in admin password |

---

## Testing & Verification

```bash
npm run lint           # ESLint across backend, student-app, and admin-app
npm test               # Automated test suite across all 3 packages (80 tests total)
npm run build:student  # Production Vite build for student-app
npm run build:admin    # Production Vite build for admin-app
```

Package-level test commands: `npm run test:backend` (57 Jest/Supertest tests), `npm run test:student` (15 Vitest tests), and `npm run test:admin` (8 Vitest tests).

---

## Documentation

- [`ARCHITECTURE.md`](ARCHITECTURE.md) — System architecture, request pipeline, deduplication engine, and database schema
- [`SETUP.md`](SETUP.md) — Local environment configuration, seeding scripts, CI/CD workflows, and hosting guide
- [`SECURITY.md`](SECURITY.md) — Vulnerability reporting and implemented backend security controls
- [`LICENSE`](LICENSE) — GNU General Public License v3.0
