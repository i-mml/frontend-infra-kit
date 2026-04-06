# Frontend Infrastructure Toolkit

A production-grade Next.js starter focused on frontend infrastructure for large-scale dashboard products.

## Project Overview

Most dashboard projects fail due to inconsistent architecture: auth logic spread across pages, weak RBAC, duplicated API hooks, and no feature governance.

Frontend Infrastructure Toolkit solves this by providing a reusable infrastructure layer with strict boundaries (`core`, `shared`, `modules`) and a demo app showing real-world patterns.

Best for teams building internal/admin dashboards, B2B SaaS control panels, and plugin-oriented frontend platforms.

## Features

- Supabase auth integration (session persistence + route protection)
- RBAC with permission-aware rendering and route guards
- Centralized data layer with React Query abstractions (`useApiQuery`, `useApiMutation`)
- Feature flag system with runtime hydration
- Global error handling (error boundary + error normalization + toasts)
- Dashboard shell (sidebar + topbar + dynamic plugin navigation)
- Plugin architecture for module registration (analytics, user management)
- Typed design system primitives with Storybook stories
- Package-style exports (`src/packages/core`, `src/packages/ui`, `src/packages/hooks`)
- Vitest unit tests for core utilities

## Architecture

```txt
/src
  /app
  /modules
  /shared
    /components
    /hooks
    /utils
  /core
    /auth
    /api
    /rbac
    /feature-flags
    /errors
```

### Design Decisions

- `core`: infrastructure logic (auth, API, RBAC, feature flags, error system)
- `shared`: reusable UI/hooks/utilities used by app and modules
- `modules`: independently pluggable features registering routes + permissions
- `app`: composition layer powered by Next.js App Router
- `packages`: simulated publishable internal package surface

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Usage Examples

### Auth

```tsx
import { useAuth, useUser } from "@/packages/core";

const { signIn, signOut } = useAuth();
const user = useUser();
```

### API Calls

```tsx
import { useApiQuery } from "@/packages/core";

const query = useApiQuery({
  queryKey: ["feature-flags"],
  queryFn: () => fetch("/api/feature-flags").then((r) => r.json()),
});
```

### Feature Flags

```tsx
import { useFeatureFlag } from "@/packages/core";

const enabled = useFeatureFlag("analytics_plugin");
```

## Screenshots / Demo

- Dashboard overview: _placeholder_
- Admin panel: _placeholder_
- Storybook UI catalog: _placeholder_

## Tech Stack

- Next.js App Router
- TypeScript (strict)
- React
- Supabase
- TailwindCSS
- TanStack Query
- Zustand
- Storybook
- Vitest

## Scripts

- `npm run dev`: start local app
- `npm run build`: production build
- `npm run lint`: lint code
- `npm run test`: run unit tests
- `npm run storybook`: run Storybook

## Future Improvements

- Server-side role sync from Supabase profile table
- Audit logging adapter integrations (Sentry/Datadog)
- Dynamic plugin loading from remote manifests
- E2E tests with Playwright
- Monorepo package extraction with Turborepo
