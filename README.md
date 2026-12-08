# Jua Afya Yangu

Swahili-language health information (25 diseases) plus a hospital finder for Kenya and Tanzania.
React + Vite + Tailwind on the front, Express + Prisma + PostgreSQL on the back.

## Requirements

- Node.js 20+, npm 10+
- PostgreSQL 16 (or Docker)
- A Google Cloud project with billing enabled and **two** API keys (see below)

## Google keys (two, on purpose)

| Key | Where it lives | Enable | Restrict to |
| --- | --- | --- | --- |
| Places key | `backend/.env` → `GOOGLE_PLACES_KEY` | Places API (New) | Your server's IP addresses |
| Maps JS key | `frontend/.env` → `VITE_GOOGLE_MAPS_KEY` | Maps JavaScript API | Your site's HTTP referrers |

The Places key never reaches the browser; every Places call goes through the backend. Drawing the map
in the browser unavoidably needs a Maps JavaScript key, which is public by nature, so lock it to your
domain and to that one API.

## Local setup

```bash
# 1. Database (skip if you already have Postgres)
docker run -d --name juaafya-db -e POSTGRES_USER=user -e POSTGRES_PASSWORD=pass -e POSTGRES_DB=juaafya -p 5432:5432 postgres:16-alpine

# 2. Backend
cd backend
cp .env.example .env            # then edit DATABASE_URL, JWT_SECRET, GOOGLE_PLACES_KEY
npm install
npx prisma migrate deploy       # applies src/prisma/migrations
npm run seed                    # inserts/updates the 25 diseases (idempotent)
npm run dev                     # http://localhost:4000

# 3. Frontend (new terminal)
cd frontend
cp .env.example .env            # then edit VITE_GOOGLE_MAPS_KEY
npm install
npm run dev                     # http://localhost:5173
```

## Docker

```bash
cp .env.example .env                    # set POSTGRES_PASSWORD, VITE_GOOGLE_MAPS_KEY
cp backend/.env.example backend/.env    # set JWT_SECRET (32+ chars), GOOGLE_PLACES_KEY
docker compose up --build
```

Frontend: http://localhost:8080 · API: http://localhost:4000/api/health.
The backend container runs migrations and the seed on every start.

## API summary

`GET /api/diseases`, `GET /api/diseases/:slug`, `GET /api/diseases/meta/filters`,
`GET /api/hospitals/nearby`, `GET /api/hospitals/details/:placeId`,
`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `GET /api/health`.
All errors: `{ "error": { "code", "message", "details?" } }`.

## Decisions worth knowing about

- **Facility classification** uses the Kenya Health Facility Registry first, then a name heuristic
  (`classifyHospital`), then `uncertain`. The registry's response shape is not formally documented, so
  the parser accepts common envelopes; verify against the real endpoint and adjust
  `lookupFacilityOwnership` if needed. The `ilm-dev` URL is a UAT host: point
  `KENYA_FACILITY_REGISTRY_URL` at production for real use.
- **Place Details phone field**: the Places API (New) has no `formattedPhoneNumber`; the backend requests
  `nationalPhoneNumber` / `internationalPhoneNumber` instead.
- **Cache** (`HospitalCache`, `HospitalDetailCache`, 24 h) keys are rounded to 3 decimals; distances are
  recomputed from the exact request coordinates on every cache hit.
- **Emergency numbers**: footer shows 999 / 112 (police and emergency services). 1195 is Kenya's
  gender-based-violence helpline and is labelled as such. Edit `frontend/src/lib/constants.ts`.
- bcrypt is provided by `bcryptjs` (pure JS, same cost factor 12, no native build in Alpine).
- Content is general health education reviewed by no clinician yet. **Have a Kenyan/Tanzanian clinician
  review `backend/src/prisma/seed.ts` before public launch.**

## Manual test checklist

1. `GET /api/health` returns `{status:"ok", db:"up"}`; stop Postgres and it returns 503 `DB_UNAVAILABLE`.
2. `GET /api/diseases` returns 25 items total across pages; `?search=ma` finds Malaria and Matiti; `?search=m` returns 400 `VALIDATION_ERROR`.
3. `GET /api/diseases?gender=FEMALE&ageGroup=ADULT` includes cervical cancer and excludes prostate cancer.
4. `GET /api/diseases/hakuna-huu` returns 404 `DISEASE_NOT_FOUND`; `/api/diseases/meta/filters` has `Cache-Control: public, max-age=3600`.
5. Register twice with the same email: 201 then 409 `EMAIL_TAKEN`; login with a wrong password gives 401 `INVALID_CREDENTIALS`; `/api/auth/me` without a token gives 401 `UNAUTHORIZED`.
6. Home page: search "malaria" → Diseases page shows Malaria; each category card opens the filtered list.
7. Disease detail page: all six sections show; the red alert box is clearly visible; the "Pata msaada" bar is sticky on a 375px screen.
8. Hospitals page: click "Tumia eneo langu" and allow; the map, markers and list appear; the same call twice in a row is served from `HospitalCache` (check the table).
9. Deny location permission: the Swahili message appears and the county dropdown (e.g. Kisumu) loads hospitals.
10. Keyboard only: Tab shows the green focus ring everywhere, the skip link works, tabs respond to arrow keys, Esc closes the details modal; the disclaimer is visible on the hospitals page.
