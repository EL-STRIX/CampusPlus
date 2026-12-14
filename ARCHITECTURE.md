# CampusPlus Architecture

CampusPlus is an npm workspaces monorepo (`backend`, `student-app`, `admin-app`) built around a single Express REST API and a PostgreSQL database managed with Prisma ORM.

## System Overview

```mermaid
flowchart TB
  subgraph Clients["Browser Clients"]
    Student["Student App (React 18 + Vite, :5173)"]
    Admin["Admin App (React 18 + Vite, :5174)"]
  end

  subgraph API["Backend API (Node.js + Express, :5000)"]
    Middleware["Helmet, CORS, Pino, JSON/Multipart, Rate Limiters"]
    PublicRoutes["Public Routes (/health, /api/v1/departments, /buildings, /reports)"]
    AdminRoutes["Admin Routes (/api/v1/admin/* + JWT Auth)"]
    Services["Services (upload, duplicateMatching, auth)"]
  end

  subgraph Storage["Persistence"]
    DB[("PostgreSQL via Prisma ORM")]
    Uploads["Local Disk (UPLOAD_DIR -> /uploads)"]
  end

  Student -->|"Multipart POST / Public GET"| Middleware
  Admin -->|"Bearer JWT"| Middleware
  Middleware --> PublicRoutes
  Middleware --> AdminRoutes
  PublicRoutes --> Services
  AdminRoutes --> Services
  Services --> DB
  Services --> Uploads
```

## Monorepo Layout

```text
Campusplus/
├── .github/workflows/        # CI/CD pipelines (backend, student-app, admin-app)
├── backend/                  # Express REST API & Prisma schema/migrations
│   ├── prisma/
│   │   ├── migrations/       # Versioned PostgreSQL migrations
│   │   ├── schema.prisma     # Data models & relations
│   │   └── seedReports.js    # Sample fault report seeder
│   ├── src/
│   │   ├── config/           # Environment validation & Prisma singleton
│   │   ├── controllers/      # Route handlers (reports, reference, auth, admin)
│   │   ├── db/seeds/         # Admin, reference, and dev seed scripts
│   │   ├── middleware/       # Auth guard, Multer, rate limiting, Zod validation, errors
│   │   ├── routes/           # Express routers (/api/v1/*)
│   │   ├── services/         # Deduplication transaction, file storage, auth
│   │   ├── utils/            # Pino logger helpers
│   │   ├── validators/       # Zod request schemas
│   │   ├── app.js            # Express app & middleware pipeline
│   │   └── server.js         # HTTP listener & graceful shutdown
│   └── uploads/              # Uploaded evidence images (gitignored except .gitkeep)
├── student-app/              # Zero-login student fault submission & tracking SPA
│   └── src/
│       ├── api/              # Public API client
│       ├── components/       # UI primitives, header, footer, camera capture
│       ├── constants/        # Form options & reference lists
│       ├── pages/            # Home, Report, Confirmation, Track, Privacy, Terms, 404
│       └── utils/            # Frontend formatting/validation helpers
└── admin-app/                # Authenticated technician/admin operations SPA
    └── src/
        ├── api/              # Authenticated admin API client
        ├── components/       # Sidebar layout, tables, modals, status controls
        ├── context/          # AuthContext (JWT state in localStorage)
        ├── pages/            # Login, Dashboard, AllReports, ReportDetail, NeedsReview, Profile
        └── utils/            # Page title mapping & display helpers
```

## Middleware & Request Pipeline

`backend/src/app.js` executes middleware in fixed order:

1. `app.set('trust proxy', 1)` for accurate client IP rate limiting behind proxies.
2. `helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } })` so uploaded evidence photos load across frontend origins.
3. `cors` allow-list checking `CORS_ALLOWED_ORIGINS` (bypassed only when `NODE_ENV === 'development'`, or for requests without an `Origin` header).
4. `pino-http` structured request logging.
5. `express.json` and `express.urlencoded` with a `1mb` payload limit.
6. Static serving of `UPLOAD_DIR` at `/uploads`.
7. Route mounts: `GET /health`, `GET /api/v1`, `/api/v1/reports`, `/api/v1` (reference data), and `/api/v1/admin` (auth + admin operations).
8. `notFoundHandler` and centralized `errorHandler`.

## Core Data Flows

### 1. Fault Submission & Deduplication (`POST /api/v1/reports`)

1. `reportSubmissionLimiter` enforces `RATE_LIMIT_MAX_REQUESTS` (default `10`) per `RATE_LIMIT_WINDOW_MINUTES` (default `60`).
2. `upload.single('photo')` buffers up to `MAX_UPLOAD_SIZE_MB` (default `5` MB) in memory (`memoryStorage`), accepting `image/jpeg`, `image/png`, and `image/webp`.
3. `validate(createReportSchema)` parses and validates form fields with Zod.
4. `submitReport` verifies that the selected `roomId` belongs to `buildingId` when both IDs are provided, calls `saveFile` to write a UUID filename to `UPLOAD_DIR`, and runs `processReportSubmission`. If any error occurs after saving the photo, `deleteFile` removes the orphaned image.
5. Inside a single `prisma.$transaction`:
   - **Visible asset tag (`deviceNumberVisible = true` with `deviceNumber`)**: Acquires a PostgreSQL transaction advisory lock via `pg_advisory_xact_lock(hashtext(roomName::deviceNumber))` to prevent duplicate inserts under concurrent submissions. If an unmerged `open` or `in_progress` report matches `roomName` (case-insensitive) and `deviceNumber`, `reportCount` increments and a new `ReportReporter` row is linked. Otherwise a new `Report` row is created.
   - **Missing/unreadable asset tag (`deviceNumberVisible = false`)**: Never auto-merges on room + device type alone. Queries active reports in the same room and device type to populate `suggestedMatchIds`, creates the report with `possibleDuplicate: true`, and surfaces it in the admin **Needs Review** queue.

### 2. Public Ticket Tracking (`GET /api/v1/reports/track/:id`)

- Accepts a full UUID, UUID prefix, or asset identifier without requiring student authentication.
- Returns report status (`open`, `in_progress`, `resolved`, `rejected`), hardware/location fields, uploaded photo URL, report count, and status history.

### 3. Admin Triage, Merging & Lifecycle

- `POST /api/v1/admin/login` verifies credentials (`bcrypt` cost factor `12`) under `authLoginLimiter` (15 failed attempts per 15 minutes) and returns an `HS256` JWT (`JWT_EXPIRY`, default `8h`).
- All protected `/api/v1/admin/*` endpoints verify the `Authorization: Bearer <token>` header in `jwtAuthMiddleware`.
- Updating status (`PATCH /api/v1/admin/reports/:id/status`) writes an immutable `ReportStatusHistory` entry linked to the acting admin.
- Reviewing flagged reports supports merging reporter records into an existing target ticket (`POST /api/v1/admin/reports/:id/merge`) or clearing the duplicate flag (`POST /api/v1/admin/reports/:id/keep-separate`).

## Database Schema

Defined in [`backend/prisma/schema.prisma`](backend/prisma/schema.prisma) for PostgreSQL:

| Table (`@@map`) | Purpose | Key Relations / Indexes |
|---|---|---|
| `reports` | Master hardware fault tickets & duplicate flags | Indexed on `[roomName, deviceNumber]`, `[status]`, `[reportCount]` |
| `report_reporters` | Individual student submissions linked to a master report | `onDelete: Cascade` -> `reports`; indexed on `[reportId]` |
| `report_status_history` | Audit trail of status transitions | `onDelete: Cascade` -> `reports`; references `admins` |
| `admins` | Administrator accounts with `bcrypt` hashes | Unique `username` |
| `departments` / `streams` | Academic department -> stream cascading dropdown options | `Stream.departmentId` -> `Department.id` |
| `buildings` / `rooms` | Campus building -> room cascading dropdown options | `Room.buildingId` -> `Building.id` |

## Frontend Routing

- **Student App (`student-app/src/App.jsx`)**: `/`, `/report` (includes WebRTC live camera capture), `/confirmation`, `/track`, `/track/:id`, `/privacy`, `/terms`, and `*` (`NotFoundPage`).
- **Admin App (`admin-app/src/App.jsx`)**: `/login` (public), and protected routes `/` (dashboard), `/reports`, `/reports/:id`, `/needs-review`, `/profile`, with catch-all redirect to `/`.
