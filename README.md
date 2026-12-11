# KrakHack platform

The website and organiser platform for AI Krak Hack, a student AI hackathon, and for the AI Possibilities Lab science club at WSEI Kraków: registration, teams, jury scoring, results, verifiable certificates and an AI quiz in one app.

Designed and built by me between February and May 2026 for the AI Krak Hack 2026 edition (27–28 March 2026) and the science club.

## What it does

**For participants and visitors**
- Public pages for each edition: challenges, schedule, teams and their projects, results, photo gallery, and an events calendar with an `.ics` feed.
- Registration and attendance confirmation by e-mail link; a membership application form for the science club.
- Team pages that teams edit themselves through a private link, plus a project changelog timeline.
- An AI knowledge quiz (easy / medium / hard, timed or untimed) with a leaderboard, the player's percentile against other players and an e-mailed report.
- Certificate verification: anyone can check a certificate by its hash at `/verify`.

**For organisers**
- One role-aware panel (`/panel`) for admins, moderators, hackathon participants, club members and jurors; navigation is generated from a declarative config and filtered by role.
- Jury scoring through expiring magic links sent to each juror.
- Bulk mailing with templates and two sender domains (hackathon and club), SMS notifications, invitation and password-reset flows.
- Certificate issuing: certificate data is canonicalised and signed with HMAC-SHA256, so a certificate cannot be edited without breaking its hash.
- Admin views for registrations, applications, users, team claims, gallery, results and editions.

## How it works

```mermaid
flowchart LR
  B[Browser] --> SPA[React SPA]
  SPA -- /api/* --> API[Express API]
  SPA -- OIDC PKCE --> KC[Keycloak]
  API -- verify JWT --> KC
  API --> PG[(PostgreSQL)]
  API --> MAIL[Resend e-mail]
  API --> IMG[Cloudinary gallery]
  API --> SMS[SMS gateway]
  API --> LLM[OpenAI-compatible LLM]
```

- **Frontend:** React 18 + TypeScript + Vite + React Router, Tailwind CSS with Radix UI and MUI components, ECharts and Recharts for quiz and admin charts.
- **Backend:** a single Express server that serves the API and the built SPA; PostgreSQL through `pg`.
- **Auth:** Keycloak with OIDC (PKCE in the browser), JWT verification on the server with `jose`, roles mapped from Keycloak realm roles.
- **Database:** 20+ numbered SQL migrations applied by a small runner (`npm run migrate`, `npm run migrate:dry`) that records applied versions in `schema_migrations`.
- **Hosting:** Railway (app service + Keycloak + Postgres); push to `main` deploys.

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS, Radix UI, MUI, ECharts, Node.js, Express, PostgreSQL, Keycloak, jose, Resend, Cloudinary, Railway

## Run it locally

You need PostgreSQL and a Keycloak realm (or only the public pages will work).

```bash
npm install
cp .env.example .env        # DATABASE_URL, KEYCLOAK_URL, KEYCLOAK_REALM, RESEND_API_KEY, CERTIFICATE_SECRET, ...
npm run migrate             # apply SQL migrations
npm run dev                 # frontend on http://localhost:5173
npm run server              # API on http://localhost:3000
```

Production build: `npm run build && npm start`.

## Project structure

```
src/app/pages/          public pages, quiz, certificate verification, login, /panel/*
src/app/components/     admin views, forms, calendar, project timeline, UI kit
src/contexts/           auth context (JWT + refresh)
server.js               Express API and SPA host
lib/certificates.js     HMAC certificate hashing and verification
migrations/             numbered SQL migrations
scripts/migrate.js      migration runner
docs/                   architecture, roles, data model, user stories, test plan
```

## Status

Side project for a student science club; last major update May 2026. Participant data, team presentations and internal working notes are not part of this repository; `src/data` holds sample teams and results.

More of my work: [madejski.ai](https://madejski.ai)
