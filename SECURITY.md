# Security Policy

**CampusPlus** is an open-source personal project licensed under GPLv3. Security issues are handled on a best-effort basis alongside codebase maintenance.

---

## Supported Version

| Version | Status |
|---|---|
| `main` (current source) | Maintained on a best-effort basis |

---

## Reporting a Vulnerability

If you spot a security issue in CampusPlus, please avoid posting exploit details in a public issue:

1. Use **GitHub Security Advisories** (**Security -> Advisories -> Report a vulnerability** in the repository, if enabled), or open a brief issue asking how to share details privately without including exploit payloads or secrets.
2. Include a clear description of the affected route or component, reproduction steps, and potential impact.

---

## Implemented Security Controls

### 1. Authentication & Passwords
- **Stateless JWT Auth:** Protected `/api/v1/admin/*` endpoints verify `Authorization: Bearer <token>` signatures (`HS256`, default `8h` expiry via `JWT_EXPIRY`).
- **Production Secret Guard:** Server startup throws immediately if `NODE_ENV=production` and `JWT_SECRET` is missing or left set to the development fallback.
- **Password Hashing:** Admin credentials in `admins` are hashed with **`bcrypt`** using cost factor `12`. Failed logins return generic invalid-credential messages to prevent username enumeration.

### 2. Rate Limiting
- **General Public Routes:** `100` requests per `15` minutes per IP (`generalLimiter`).
- **Report Submissions:** Configurable via `RATE_LIMIT_MAX_REQUESTS` (default `10`) per `RATE_LIMIT_WINDOW_MINUTES` (default `60`) per IP (`reportSubmissionLimiter`).
- **Admin Login:** `15` failed attempts per `15` minutes per IP (`authLoginLimiter`, `skipSuccessfulRequests: true`).

### 3. HTTP Headers & CORS
- **Helmet:** Configures HTTP security headers with `crossOriginResourcePolicy: { policy: 'cross-origin' }` so uploaded evidence images load across frontend origins.
- **CORS Allow-List:** Non-development environments enforce explicit origin matching against `CORS_ALLOWED_ORIGINS`.

### 4. Input Validation & Database Access
- **Zod Schemas:** Request bodies and payloads are validated before reaching controllers (`validate` middleware).
- **Parameterized Queries:** Database access uses Prisma ORM query builders rather than string-concatenated SQL. JSON/URL-encoded request bodies are capped at `1mb`.

### 5. File Upload Safety
- **Memory Buffer & Strict Filtering:** Multer uses `memoryStorage` capped at `1` file per submission and `MAX_UPLOAD_SIZE_MB` (default `5` MB), allowing only `image/jpeg`, `image/png`, and `image/webp` MIME types and matching extensions.
- **Post-Validation Disk Write & Rollback:** `saveFile` writes images only after payload and room checks succeed, generating UUID filenames in `UPLOAD_DIR`; `deleteFile` removes the stored file if submission processing fails.
