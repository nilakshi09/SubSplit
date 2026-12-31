<div align="center">

# SubSplit

**Your subscriptions. Split automatically.**

SubSplit finds subscription charges in your Gmail, splits them with your group, and keeps track of who owes what.

[![CI](https://github.com/nilakshi09/SubSplit/actions/workflows/deploy.yml/badge.svg)](https://github.com/nilakshi09/SubSplit/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_18-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)

[**Live app**](https://sub-split-one.vercel.app) · [API health](https://subsplit-backend.onrender.com/api/health) · [Technical spec](docs/tech-specification.md)

</div>

---

## Why SubSplit?

One person in every group pays for Netflix, Spotify or ChatGPT, and then has to remind everyone else each month. Most expense apps still need someone to enter the charge by hand.

SubSplit starts from the billing email, so the charge gets recorded without anyone typing it in.

## Features

- **Gmail detection:** recognises billing emails from 35 services, including Netflix, Spotify, YouTube Premium, Hotstar, ChatGPT Plus, Notion and GitHub.
- **Review before tracking:** new subscriptions wait in *Pending Review* with a confidence score until you confirm or dismiss them.
- **Repeat charges:** a new bill for a subscription you already track is recorded once, with one notification.
- **Groups:** create a group and invite friends with a link.
- **Balances and settlements:** see balances per group, record a payment, and let the receiver confirm or reject it.
- **Payment links:** UPI, Venmo and PayPal links with the amount filled in.
- **Reminders:** unpaid balances get a reminder after 3, 7 and 14 days.
- **Dashboard:** monthly spend, yearly estimate, pending items and recent activity in one place.

## How it works

```mermaid
flowchart LR
    A[Billing email in Gmail] --> B[Match sender and<br/>read amount and date]
    B --> C{Already tracked?}
    C -- No --> D[Pending Review]
    D -- Confirm --> E[Active subscription]
    C -- Yes --> F[Record charge]
    F --> G[Update group balances]
    G --> H[Notify and remind]
    H --> I[Settle up]
```

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, Zustand, React Router |
| Backend | Node.js, Express, TypeScript, Zod, node-cron |
| Database | Supabase (PostgreSQL) |
| Auth | Google OAuth 2.0, Supabase email login, JWT |
| Integrations | Gmail API (read-only) |
| Hosting | Vercel (frontend), Render (backend) |
| CI | GitHub Actions |

## Architecture

```mermaid
flowchart TB
    U[Browser] --> FE[React app<br/>Vercel]
    FE -->|REST + JWT| BE[Express API<br/>Render]
    BE --> DB[(Supabase<br/>PostgreSQL)]
    BE --> GM[Gmail API]
    CR[Cron jobs] --- BE
```

```text
SubSplit/
├── frontend/src/
│   ├── components/      # Landing sections, dashboard, groups, shared UI
│   ├── pages/           # One file per route
│   ├── stores/          # Zustand stores
│   ├── hooks/           # Hooks around the stores
│   └── lib/             # API client, Supabase client, currency helpers
├── backend/src/
│   ├── routes/          # REST endpoints
│   ├── services/        # Gmail, parser, charges, balances, payments
│   ├── jobs/            # Scheduled jobs
│   ├── middleware/      # Auth, rate limiting, error handling
│   └── config/          # Environment and Google OAuth setup
└── docs/                # Idea, requirements, technical spec
```

## Getting started

### You will need

- Node.js 18 or newer
- A [Supabase](https://supabase.com) project
- A [Google Cloud](https://console.cloud.google.com) project with the **Gmail API** enabled and an OAuth 2.0 **Web application** client

### 1. Clone the repo

```bash
git clone https://github.com/nilakshi09/SubSplit.git
cd SubSplit
```

### 2. Set up the database

Create the tables in the Supabase SQL Editor. The SQL is in the [technical spec](docs/tech-specification.md): table schemas in section 5.2, security policies in 5.3, and the `increment_balance` function in 10.4.

### 3. Set up Google OAuth

Add this redirect URI to your OAuth client:

```text
http://localhost:3001/api/auth/google/callback
```

While the OAuth app is in testing mode, add your Gmail address as a test user.

### 4. Run the backend

```bash
cd backend
cp .env.example .env    # then fill in the values below
npm install
npm run dev             # http://localhost:3001
```

| Variable | Description |
| --- | --- |
| `PORT` | API port, default `3001` |
| `NODE_ENV` | `development` or `production` |
| `FRONTEND_URL` | `http://localhost:5173` |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key. Keep it on the server only |
| `JWT_SECRET` | Random string, e.g. `openssl rand -hex 32` |
| `JWT_EXPIRY` | Session length, default `24h` |
| `GOOGLE_CLIENT_ID` | OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | OAuth client secret |
| `GOOGLE_REDIRECT_URI` | The redirect URI from step 3 |
| `TOKEN_ENCRYPTION_KEY` | Random string, e.g. `openssl rand -hex 16` |

### 5. Run the frontend

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3001
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Then, in a second terminal:

```bash
cd frontend
npm install
npm run dev             # http://localhost:5173
```

### Useful commands

| Folder | Command | What it does |
| --- | --- | --- |
| `frontend` | `npm run build` | Production build |
| `frontend` | `npm run typecheck` | Type-check only |
| `frontend` | `npm run lint` | ESLint |
| `backend` | `npm run build` | Compile to `dist/` |
| `backend` | `npm start` | Run the compiled server |

## API overview

All routes start with `/api`. Apart from the health check and sign-in, they need an `Authorization: Bearer <token>` header.

| Area | Path | Covers |
| --- | --- | --- |
| Auth | `/auth` | Google and email sign-in, current user, revoke Gmail access |
| Subscriptions | `/subscriptions` | List, add, scan Gmail, confirm, change status, remove |
| Groups | `/groups` | Create, invite, join, leave, manage members |
| Splits | `/splits` | Equal, percentage and fixed split rules |
| Balances | `/balances/global`, `/groups/:id/balances` | Overall and per-group balances |
| Settlements | `/settlements` | Record, confirm or reject a payment |
| Payments | `/payments` | Payment details and payment links |
| Notifications | `/notifications` | List, mark as read, delete |

## Background jobs

| Job | Schedule | What it does |
| --- | --- | --- |
| Email poller | Every 5 minutes | Checks connected Gmail accounts for billing emails |
| Reminder sender | Every hour | Sends reminders for unpaid balances |
| Cancellation detector | Daily, 6 AM | Marks a subscription cancelled after two missed billing cycles |
| Monthly summary | 1st of the month, 9 AM | Sends each user a spending summary |

## Security and privacy

- Gmail access is **read-only** and can be revoked from Settings.
- Google tokens are AES-encrypted before they are stored.
- Only billing details are saved (service, amount, date, sender and subject), not the email body.
- API and login routes are rate-limited in production.
- CORS only allows the live app and local development.

## Roadmap

- [ ] Screen for choosing percentage and fixed splits (the API already supports them)
- [ ] Assign a subscription to a group from the app
- [ ] Automated tests

## License

Released under the [MIT License](LICENSE).

---

<div align="center">

Built by **Nilakshi Rahangdale** · B.Tech CS, PIEMR Indore

[GitHub](https://github.com/nilakshi09) · [Live app](https://sub-split-one.vercel.app)

</div>
