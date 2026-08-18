# Stack profiles & library recommendations

Recommendation source for intake sections 2, 3, 5. Snapshot written 2026-08; libraries move — when a pick matters (auth especially), spend one quick web check to confirm it's still current before recommending. Load any installed skill matching the chosen platform before finalizing stack answers.

Rule zero: **recommend within the user's stack.** A Laravel shop gets the best Laravel answer, not a Next.js pitch. Only propose a stack switch when the requirements genuinely can't be met (e.g. offline-first mobile from a server-rendered monolith).

## Laravel (PHP)

| Concern | Recommend | Note |
|---|---|---|
| Base | Laravel (current major) + Eloquent + Pest | |
| Admin/CRUD | **Filament** | resources give list/create/edit/delete + tables + forms + widgets from one class — for admin-panel apps this replaces most bespoke UI; see crud.md |
| Frontend (non-admin) | Livewire (PHP-first teams) or Inertia + React/Vue (JS-comfortable teams) | ask, don't assume |
| Auth | Breeze (simple) / Fortify+Jetstream (2FA, teams) · Sanctum for API/mobile tokens | stack-native beats external here |
| RBAC | spatie/laravel-permission | de facto standard |
| Multi-tenancy | stancl/tenancy, or tenant_id global scopes for shared-schema | |
| Queues/jobs | Laravel queues + Horizon | built in — use them before reaching for anything external |

## Node / TypeScript backend

| Concern | Recommend | Note |
|---|---|---|
| Framework | NestJS (large/structured teams) or Hono/Express (lean APIs) | |
| ORM | Drizzle or Prisma | either; don't relitigate |
| Auth | Better-Auth | TS-native, self-hosted, orgs/2FA plugins; managed alternative: Clerk/Supabase Auth |
| Admin/CRUD | AdminJS over the ORM, or a React frontend with Refine (see crud.md) | |
| Validation | zod — one schema per entity shared client/server | this is the DRY spine of TS stacks |
| Jobs | BullMQ | |

## Python

| Concern | Recommend | Note |
|---|---|---|
| CRUD/records app | **Django** + Django admin (django-unfold for a modern admin skin) + allauth | the admin gives CRUD for free; the lazy correct choice for internal tools |
| API-first service | FastAPI + SQLAlchemy 2 + Alembic + fastapi-users | add SQLAdmin or Starlette-Admin if internal CRUD screens are needed |
| API layer (Django) | Django REST Framework or django-ninja | ninja for new, typed APIs |
| RBAC | Django groups/permissions (built in) · custom permission map for FastAPI | |

## Next.js / React full-stack

| Concern | Recommend | Note |
|---|---|---|
| Framework | Next.js App Router | SPA alternative: Vite + TanStack Router |
| UI kit | shadcn/ui | components are owned code — matches the DRY contract |
| Auth | Better-Auth · Clerk (managed) · Auth.js v5 (only if already committed) | |
| ORM/DB | Drizzle or Prisma + Postgres (Neon/Supabase) | |
| Tables | TanStack Table, wrapped once in a shared DataTable | |
| CRUD-heavy apps | consider **Refine** (headless CRUD framework, works with shadcn) — see crud.md | |
| Charts | Recharts · Tremor for metrics-first dashboards | |
| Forms | react-hook-form + zod | |
| Toasts / icons | sonner / lucide-react | |
| Starter kits | next-shadcn-dashboard-starter (free) · ixartz SaaS-Boilerplate (RBAC+tenancy) · Makerkit/Supastarter (paid, most complete) | judge fit, don't force |

## Mobile

| Concern | Flutter | React Native |
|---|---|---|
| Base | Flutter stable + Riverpod + go_router | Expo + expo-router + TanStack Query |
| UI | Material 3 / Cupertino, themed via ThemeData tokens | NativeWind (Tailwind tokens shared with a web app) or Tamagui |
| Local data | drift (SQLite) | expo-sqlite / WatermelonDB (offline-heavy) |
| Auth | token auth against the backend; Firebase/Supabase Auth if no backend of your own | same |
| Pick which | team knows Dart, or pixel-consistent UI both platforms | team knows React, or sharing code with a web app |

Mobile apps still need a backend — pick one of the backend profiles above for it, and put the API contract in architecture.md.

## Cross-stack defaults

- **Tenancy (shared schema)**: tenant_id on every tenant-owned table, enforced in ONE place — a global scope / query helper all data access routes through, never per-query discipline. Postgres RLS as a second layer where available.
- **RBAC**: enum role on the membership table + a permissions map in code, until roles must be admin-editable at runtime — only then the roles/permissions/role_permissions tables.
- **Payments** Stripe · **email** Resend/Postmark (or the stack's mailer with any SMTP provider) · **error tracking** Sentry — all stacks.
- **Deploy targets with constraints** (Cloudflare Workers, serverless, shared PHP hosting): check the constraint before finalizing the stack profile, and load the matching platform skill if installed.
