# Academia App

A full-featured academic management system built with Next.js. It allows administrators, faculty, and students to manage courses, enrollments, grades, and reports through a clean dashboard interface.

---

## Project Overview

Academia App is a role-based web application that covers the core operations of an academic institution:

- **User management** — register and manage users with roles: `admin`, `faculty`, and `student`
- **Course management** — create, edit, and delete courses
- **Enrollment management** — enroll/unenroll students individually or in bulk
- **Grade management** — assign, update, and delete grades; bulk grade entry supported
- **Faculty management** — assign faculty to courses
- **Reports** — view generated academic reports
- **Dashboard** — visual overview with enrollment bar charts, popular courses, and top students leaderboard

Authentication is cookie-based (JWT stored as an `httpOnly` cookie). Route access is protected by a middleware proxy that redirects unauthenticated users to `/login` and authenticated users away from auth pages.

---

## Demo Credentials

> **Admin account** — full access to all features

| Field    | Value             |
| -------- | ----------------- |
| Email    | admin@example.com |
| Password | password123       |

---

## Setup Instructions

### Prerequisites

- Node.js 18+
- A running backend API (the app communicates with it via `NEXT_PUBLIC_BASE_URL`)

### 1. Clone the repository

```bash
git clone <repository-url>
cd academia-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:<backend-port>
```

Replace `http://localhost:<backend-port>` with the URL of your backend API.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production build

```bash
npm run build
npm run start
```

---

## Architecture & Key Decisions

### Framework — Next.js 16 (App Router)

The App Router is used throughout. Pages are organized under `src/app/` using route groups:

- `(auth)/` — public routes: `/login`, `/register`
- `(dashboard)/` — protected routes under `/dashboard`

Each route group has its own layout, keeping the auth UI and the dashboard shell completely separate.

### Server Actions

All data fetching and mutations are handled by **Next.js Server Actions** (`"use server"`) located in `src/actions/`. This avoids building a separate API layer on the frontend — the server actions call the backend REST API directly and forward the auth token from the request cookie. Benefits:

- No client-side token exposure
- Form submissions work without a client fetch layer
- `revalidateTag` keeps cached data fresh after mutations

### Middleware for Route Protection

`src/proxy.ts` exports a middleware function that checks for the presence of an auth cookie and redirects accordingly. This is the single access-control gate for all protected routes, keeping individual pages free of auth logic.

### Validation — Zod

All form inputs are validated with **Zod schemas** (`src/schemas/`) before being sent to the backend. The same schemas generate TypeScript types via `z.infer<>`, keeping runtime validation and static typing in sync.

### Client State — Zustand

Lightweight client-side state is managed with **Zustand** stores (`src/store/`):

- `sidebar-store.ts` — tracks sidebar open/closed state
- `toast-store.ts` — drives the global toast notification system

Zustand was chosen over React Context for its minimal boilerplate and absence of provider wrappers.

### UI — Tailwind CSS v4 + shadcn/ui + Lucide Icons

Styling is done entirely with **Tailwind CSS v4**. Component primitives come from **shadcn/ui** (`components.json`). Icons are from **Lucide React**. Charts on the dashboard use **ApexCharts** via `react-apexcharts`.

### Project Structure

```
src/
├── actions/        # Server Actions (data fetching & mutations)
├── app/            # Next.js App Router pages & layouts
│   ├── (auth)/     # Login & Register pages
│   └── (dashboard)/# Protected dashboard pages
├── components/     # Shared & feature-specific UI components
├── schemas/        # Zod validation schemas
├── store/          # Zustand client state stores
└── proxy.ts        # Middleware — route protection
```
# -academic-management
