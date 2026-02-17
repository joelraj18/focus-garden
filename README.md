# Focus Garden

A full-stack focus-tracking app with a **Netflix-inspired dark UI**, built with:

- **Frontend**: React 18 + TypeScript, Vite, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: Express (Node.js), TypeScript
- **Database**: PostgreSQL via Drizzle ORM
- **State**: TanStack Query

The app lets you run timed focus sessions, see a visual “field” of completed sessions, and view aggregate stats. It now includes an **Export to Excel** feature for your session history.

## Getting Started

### 1. Prerequisites

- Node.js 18+ and npm
- PostgreSQL instance (local or hosted)

### 2. Install Dependencies

From the project root:

```bash
npm install
```

### 3. Configure Environment

Create a `.env` file in the project root based on `.env.example`:

```bash
cp .env.example .env
```

Update the values as needed:

- `DATABASE_URL` – Postgres connection string
- `PORT` – Port to run the combined API + client server (default: `5000`)

### 4. Database Setup

Push the schema to your database using Drizzle:

```bash
npm run db:push
```

On first run, the server will seed a few sample sessions if the table is empty.

### 5. Development

Run the app in development mode (Express + Vite dev server):

```bash
npm run dev
```

Open `http://localhost:5000` in your browser.

### 6. Production Build

Build and run the production bundle:

```bash
npm run build
npm start
```

## Features

- **Focus Timer** – Start category-based focus sessions with smooth animations and ambient audio.
- **Field View** – Visual grid of completed sessions, grouped by day using animated trophy cups.
- **Stats Dashboard** – Total time, session count, streaks, and category breakdown with charts.
- **Netflix-style Dark UI** – Deep dark surfaces, glowing cards, and premium typography.
- **Export to Excel** – Export your completed focus sessions to an `.xlsx` file with one click.

## Export to Excel

On the **Field** page:

- Use the **“Export to Excel”** button to export **all completed sessions** currently stored in the database.
- The export includes: Date, Category, Duration (minutes), Status, Cup Type, and Notes.
- Files are named with a timestamp, e.g. `focus-sessions-2026-02-16T12-34-56-789Z.xlsx`.

## Scripts

- `npm run dev` – Start Express + Vite in development.
- `npm run build` – Build server and client for production.
- `npm start` – Run the compiled server (`dist/index.cjs`).
- `npm run check` – Type-check the project with `tsc`.
- `npm run db:push` – Push Drizzle schema to the configured database.

## Code Quality & Conventions

- TypeScript used end-to-end (server, client, and shared types).
- Shared API contracts live under `shared/` and are reused on both server and client.
- React Query handles data fetching and caching.
- Tailwind + shadcn/ui provide consistent, themeable components.

For additional changes, follow existing patterns in `client/src/pages`, `client/src/components`, `server/`, and `shared/` to keep the app maintainable and scalable.

