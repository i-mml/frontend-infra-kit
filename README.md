# Frontend Infrastructure Toolkit

Production-grade frontend infrastructure for scalable dashboard systems.

[![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20Realtime-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![TanStack Query](https://img.shields.io/badge/TanStack%20Query-Data%20Layer-FF4154?logo=react-query&logoColor=white)](https://tanstack.com/query)
[![Storybook](https://img.shields.io/badge/Storybook-Design%20System-FF4785?logo=storybook&logoColor=white)](https://storybook.js.org/)

---

## Why This Project Exists

Most dashboard codebases become hard to scale because core concerns are mixed into feature pages:

- auth is duplicated in multiple screens
- permission logic is inconsistent
- API calls are ad-hoc and hard to cache/retry correctly
- feature flags and plugin onboarding are afterthoughts

**Frontend Infrastructure Toolkit** addresses this by acting like an internal framework:

- clear architectural boundaries
- reusable core primitives
- plugin-ready module system
- production-focused defaults for DX, quality, and extensibility

This repository is intentionally built to be **recruiter-friendly** and representative of how large SaaS dashboard teams structure frontend systems.

---

## What You Get

- **Authentication Foundation**
  - Supabase auth client/server integration
  - session persistence
  - protected route middleware
  - ergonomic hooks: `useAuth()`, `useUser()`
- **RBAC System**
  - roles: `admin`, `manager`, `user`
  - permission map and checks
  - route/UI protection via permissions
  - hook: `usePermission(permission)`
- **Data Access Layer**
  - centralized API client
  - normalized error strategy
  - React Query abstraction hooks
  - retry, cache, and stale-time defaults
- **Feature Flags**
  - static + runtime hydration pattern
  - hook: `useFeatureFlag("flag_name")`
- **Global Error Handling**
  - app-level error boundary
  - normalized error model
  - pluggable logger
  - toast-driven mutation failure feedback
- **Dashboard Infrastructure**
  - responsive shell (`Sidebar` + `Topbar`)
  - dynamic plugin navigation
  - modular page composition
- **Plugin Architecture**
  - typed plugin contract (`routes`, `permissions`, `component`)
  - registry-based dynamic module loading
  - example plugins: Analytics + User Management
- **Design System + Storybook**
  - typed UI primitives (`Button`, `Input`, `Modal`, `Table`)
  - stories included for each core component
- **Package-Oriented Exports**
  - `src/packages/core`
  - `src/packages/ui`
  - `src/packages/hooks`
- **Engineering Quality**
  - strict TypeScript
  - ESLint + Prettier
  - unit tests with Vitest
  - absolute imports

---

## Architecture

```txt
/src
  /app                      # Next.js routes and composition
  /modules                  # Pluggable business modules
  /shared
    /components             # Reusable UI and layout components
    /hooks                  # Shared hooks
    /utils                  # Utilities
  /core                     # Infrastructure layer
    /auth
    /api
    /rbac
    /feature-flags
    /errors
```

### Architecture Principles

- **Separation of concerns**: core infra stays independent from feature pages.
- **Composable modules**: plugins register capability rather than hardcoding routes everywhere.
- **Predictable data flow**: API + query behavior is centralized, not reinvented per page.
- **Scalable UI strategy**: shared design primitives prevent divergent component patterns.

---

## Demo Application

This repository includes a working dashboard demo that exercises the toolkit:

- Login flow with Supabase-ready auth wiring
- Protected routes via middleware
- Admin page with permission checks
- Plugin routes:
  - `/dashboard/analytics`
  - `/dashboard/users`
- Runtime feature-flag hydration from `/api/feature-flags`

For role simulation in demo mode, email naming convention is used:

- email containing `admin` -> `admin`
- email containing `manager` -> `manager`
- otherwise -> `user`

---

## Quick Start

### 1) Install

```bash
npm install
```

### 2) Configure environment

```bash
cp .env.example .env.local
```

Set values in `.env.local`:

```env
NEXT_PUBLIC_APP_NAME=Frontend Infrastructure Toolkit
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_API_BASE_URL=
```

### 3) Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Usage Examples

### Auth Hooks

```tsx
import { useAuth, useUser } from "@/packages/core";

export function SessionActions() {
  const { signIn, signOut } = useAuth();
  const user = useUser();

  return (
    <div>
      <p>{user?.email}</p>
      <button onClick={() => void signOut()}>Sign out</button>
    </div>
  );
}
```

### Query Abstraction

```tsx
import { useApiQuery } from "@/packages/core";

const flagsQuery = useApiQuery({
  queryKey: ["feature-flags"],
  queryFn: () => fetch("/api/feature-flags").then((r) => r.json()),
});
```

### Permission-Aware Rendering

```tsx
import { usePermission } from "@/packages/core";

export function AdminOnlySection() {
  const canViewAdmin = usePermission("admin:view");
  if (!canViewAdmin) return null;
  return <section>Admin content</section>;
}
```

### Feature Flags

```tsx
import { useFeatureFlag } from "@/packages/core";

const analyticsEnabled = useFeatureFlag("analytics_plugin");
```

---

## Scripts

- `npm run dev` - start local development server
- `npm run build` - build for production
- `npm run start` - start production server
- `npm run lint` - run ESLint
- `npm run test` - run unit tests
- `npm run test:watch` - run tests in watch mode
- `npm run storybook` - run Storybook
- `npm run build-storybook` - build static Storybook
- `npm run format` - check formatting
- `npm run format:write` - apply formatting

---

## Screenshots / Demo

- Dashboard Overview - _placeholder_
- Role-Based Admin Access - _placeholder_
- Plugin Pages (Analytics, User Management) - _placeholder_
- Storybook UI Catalog - _placeholder_

---

## Tech Stack

- Next.js (App Router)
- TypeScript (strict mode)
- React
- Supabase
- TailwindCSS
- TanStack Query
- Zustand
- Storybook
- Vitest
- ESLint + Prettier

---

## Recruiter Highlights

If you are reviewing this project for hiring:

- demonstrates architecture thinking beyond single-page implementation
- shows practical trade-offs between speed (demo role mapping) and scalability (typed core systems)
- reflects real enterprise concerns: auth, RBAC, governance, pluginability, DX
- includes test coverage and documentation quality expected in production teams

---

## Roadmap

- Supabase profile table + server-validated role resolution
- OAuth providers and MFA flows
- observability adapters (Sentry, Datadog)
- remote plugin manifests and lazy-loaded module federation strategy
- Playwright end-to-end suite
- monorepo extraction (Turborepo + publishable packages)

---

## License

MIT (recommended for open-source distribution).
