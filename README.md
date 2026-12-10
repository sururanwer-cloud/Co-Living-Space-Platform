# Co-Living Space Platform

A centralized web platform for discovering verified shared accommodations, matching compatible roommates, and managing co-living properties with role-based dashboards for tenants, owners, and admins.

## Tech Stack

- **Frontend:** React.js (Vite) + Tailwind CSS
- **Backend:** Node.js + Express.js (REST API)
- **Database:** PostgreSQL
- **Language:** JavaScript
- **Deployment:** Vercel

## Monorepo Structure

```text
.
├── apps/
│   ├── api/        # Express REST API and PostgreSQL data layer
│   └── web/        # React + Vite + Tailwind frontend
├── docs/           # PRD, architecture notes, and 15-day roadmap
├── .env.example
├── package.json
└── README.md
```

## Getting Started

1. Copy `.env.example` to `.env` and update `DATABASE_URL` and `JWT_SECRET`.
2. Install dependencies from the root folder:
   ```bash
   npm install
   ```
3. Run both API and Web apps together:
   ```bash
   npm run dev
   ```
   - Web app: `http://127.0.0.1:5173`
   - API server: `http://localhost:4000`
