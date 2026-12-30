# RIDEROS

A calm, bold, high-contrast full-stack **MERN + TypeScript** platform helping India's delivery riders and drivers track what they really earn, stay safe, spot scams, plan savings, and resolve complaints.

## Highlights

- **Design system**: Single-source CSS tokens (`src/styles/tokens.css`), Dark (default) & Sunlight modes, **WCAG 2.2 AA** verified contrast (including Amber for waiting/warnings), **Mukta** (English + हिन्दी), exact `14 / 16 / 20 / 28 / 44 px` scale, `tabular-nums` Indian rupee formatting (`₹1,25,000`), `48 px+` touch targets, `360 px+` mobile-first layout, and GPU-composited motion respecting `prefers-reduced-motion`.
- **4-Step Verification Flow**: Aligned **Login → Valid ID (DL / RC / Rider ID / PAN / Aadhaar last 4 only) → OTP → Face Verification** (`getUserMedia` camera preview + demo fallback), plus **Benefits of joining RIDEROS**.
- **First-run setup (3 steps)**: Language, platforms, and weekly goal before opening Home.
- **Home & Signature Shift Bar**: Net profit (`44 px`), interactive **Riding / Waiting / Break** bar (pattern + icon + color), `₹/hr`, weekly goal, Start/End shift, **Riding mode** (minimal oversized display), and **End-of-shift summary** with 1-tap fuel logging.
- **Fast Money Tools**:
  - **Add earning / expense**: 3-tap number pad, presets, platform chips, and **Voice entry** (`"Zomato 450, petrol 120"` in Hindi/English with confirm-before-save + typing fallback).
  - **Earnings & "Was it worth it?"**: Day/Week/Month Recharts breakdowns + profit/hr comparison gated until enough data exists.
  - **Savings & investments**: Goal progress, transparent math, RD/PPF/Sweep-in FD/SIP/APY/Gold comparison, interactive growth calculator, and safety-first order (*educational only — not SEBI advice*).
- **On-Device & Server ML**:
  - Linear regression (OLS) earnings forecast, empirical platform `₹/hr` predictor, MAD anomaly detector (expense spikes, duplicates, high waiting ratio), and offline English/Hinglish/Hindi Naive Bayes note classifier.
- **Safety, Cybersecurity & Privacy**:
  - **SOS**: Press-and-hold circular trigger with radar pulse, 5s countdown + cancel, honest per-contact delivery status, Call `112` offline link, and opt-in **Emergency card** (OFF by default).
  - **Cyber Security**: Offline scam/phishing message checker (0–100 risk score), filterable active threats, interactive checklist, and 1930 helpline info.
  - **Privacy & Low-data mode**: Live location-sharing status + Stop button, low-data toggle (delays map/images until tapped), JSON export, and confirmed local data deletion.
- **Operations**:
  - Offline schematic **Map** with facility filter chips, **Complaints** with timeline & local evidence upload, **Assistant** with confirm-before-action, **Profile & settings**, **Wireframes**, **Design tokens**, and filterable **Admin** tables.

## Hardened MERN Backend (`server/`)

- **Stack**: Express 5, TypeScript, MongoDB (`mongoose`), `socket.io`, `zod`, `helmet`, `express-rate-limit`, `jsonwebtoken`.
- **Security**:
  - Short-lived JWT access tokens (`15m`, held in JS memory) + rotating `HttpOnly`/`SameSite=Strict` refresh cookie (`7d`) with reuse detection.
  - Cryptographic OTPs stored as HMAC-SHA256, verified with `crypto.timingSafeEqual`, TTL auto-expiry, and per-account lockout.
  - **AES-256-GCM** encryption at rest for phone numbers & emergency contacts.
  - Strict RBAC (`rider` | `union_helper` | `admin`) on `/api/admin/*` and `/api/security/audit-logs`.
  - Express-5-safe recursive NoSQL/prototype-pollution sanitizer + Mongoose `sanitizeFilter`.
  - Idempotent `POST /api/ledger/sync/batch` for weak mobile connections.
  - GeoJSON `2dsphere` facility queries (`GET /api/facilities?lng=...&lat=...&radiusKm=...`).
  - Append-only `AuditLog` (180-day TTL).

## Run locally

### 1. Frontend (runs standalone in Local Demo mode immediately)
```bash
npm install
npm run dev
```

### 2. Full MERN Stack (MongoDB + hardened API)
```bash
docker compose up --build
# Seed sample rider (9876543210) and admin (9000000001):
cd server && npm run seed
```

## Checks & Tests

```bash
# Unit tests (via bundled tsx + Node built-in test runner)
.\server\node_modules\.bin\tsx --test tests/core.test.ts

# Frontend lint & build
npm run lint
npm run build

# Backend typecheck & build
cd server && npm run typecheck && npm run build
```

> **Honest demo note**: Sample figures are clearly labeled `Sample data`. Without the backend/SMS gateway connected, no real SMS, OTP, KYC check, GPS share, complaint submission, or 112/1930 phone call is sent.
