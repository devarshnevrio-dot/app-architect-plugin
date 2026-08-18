# Intake questionnaire

The interview for Phase 1. Work top to bottom — each section's answers constrain the next. Every section must end with a recorded decision. Skip a question only when a prior answer already decides it (note that it was decided by implication).

## 1. Project shape

- **Purpose & users**: what is the app, who uses it (internal team / customers / both), rough scale (10 users or 10k tenants).
- **Platform**: web app · mobile app (iOS/Android/both) · web + mobile · API/backend only · desktop. This is the first fork — it decides which later sections even apply.
- **Public surface**: does this include a marketing site / landing page / docs / blog in front of the app? If yes, `web-presence.md` applies and SEO, rendering strategy (static vs SSR), and conversion tracking become intake decisions, not afterthoughts. A landing page on its own is a valid whole project — skip straight to §5-6 and web-presence.md.
- **Scratch or existing**: if existing, which parts are untouchable (data, API contracts) and which are open.
- **Product type**: internal admin tool · customer-facing SaaS · CRUD/records system · analytics dashboard · content/commerce app · operations console. Drives defaults everywhere below. If the app is mostly CRUD over entities, flag it now — `crud.md` may replace most of section 6 with a CRUD framework choice.
- **Repo layout**: monorepo (recommend when frontend+backend+shared types ship together, or web+mobile share code) · single app · separate repos.

## 2. Tech stack

- **Primary stack**: the user's existing skills and team decide this more than anything — ask what they work in, then recommend the matching profile from `stacks.md` (Laravel · Node · Python/Django · Python/FastAPI · Next.js/React · Flutter · React Native · other user-named). Never push a stack change on someone productive in their own.
- **Versions, package manager, deployment target** (shared hosting / VPS / container platform / Vercel / Cloudflare / app stores) — deployment can force stack choices, so ask it here.
- **Database**: Postgres (default) · MySQL/MariaDB (Laravel-common) · SQLite (small internal tools, mobile-local) · managed (Supabase/Neon/PlanetScale). ORM/query layer per the stack profile.

## 3. Auth & security

- **Auth provider**: per-stack options from stacks.md — the stack's native auth (Laravel Breeze/Fortify, Django auth+allauth) vs library (Better-Auth, Auth.js) vs managed (Clerk/Supabase/Firebase Auth). Recommend the stack-native option when one exists — it's the maintained, documented path. Ask login methods: email+password, magic link, OAuth providers (which), SSO/SAML (enterprise?), 2FA. Mobile: token strategy for the API.
- **Access model**: none · simple roles (admin/member) · full RBAC (roles + permissions, admin-editable) · ABAC. Recommend the simplest that covers the stated modules; dynamic RBAC tables only if roles are editable at runtime.
- **Tenancy**: single-tenant · multi-tenant shared-schema (tenant_id column — the default) · schema-per-tenant · database-per-tenant. If multi-tenant: tenant creation (self-serve / invite), super-admin console?, subdomain or path based?
- **Session/security details**: session strategy (per auth choice), audit logging?, rate limiting, secrets handling.

## 4. Modules & data

- **Module list**: enumerate every module/screen-group (e.g. Dashboard home, Users, Orders, Billing, Reports, Settings). For each: core entities, operations (plain CRUD? workflows? both), who can access it (feeds the permission matrix).
- **Resource definitions**: for each CRUD entity, capture per `crud.md` — fields with types/validation, relations, list columns, filters, per-role access. This single definition later drives migration, API, table, and forms.
- **Database schema**: from the modules, draft the entity list + relationships and confirm. Tenancy column strategy, soft-delete or hard, timestamps/audit conventions.
- **API shape**: per stack profile (REST · server actions/tRPC · GraphQL). Mobile or third-party consumers force a real API; server-rendered monoliths (Laravel/Django) may need none beyond their forms.
- **Integrations**: payments, email sender, file storage, external APIs, background jobs/queues, realtime (websockets/push)?

## 5. Design language

(Skip for API-only builds. For mobile, "layout" questions become navigation-pattern questions — see components.md.)

- **Aesthetic direction**: ask for references (apps they like, brand assets) or offer the named directions from [`design-craft.md`](design-craft.md) §1 — minimal/editorial · soft · brutalist/Swiss · dense/cockpit · expressive · brand-custom. Read design-craft.md before proposing: a direction is a set of committed constraints, not a mood word, and its ban list is what separates a designed app from a machine-made one. **Declare the one-line design read** here and record it — every later visual decision is judged against it.
- **Established design system?** If the brief names or reads as Material, Fluent, Carbon, Polaris, Atlassian, Primer, GOV.UK, USWDS, Bootstrap, Radix, shadcn, or Tailwind, use the official package (design-craft.md §2). If the reference is aesthetic-only ("Stripe-like"), say plainly that the result approximates the feeling and build it from tokens.
- **Color palette**: brand colors if they exist; otherwise propose primary + neutrals + semantic (success/warning/danger/info). Light, dark, or both (recommend both via tokens — cheap at token level from day one).
- **Typography**: one UI font + optional display font; type scale.
- **Icons**: one set only, per stack profile. Density: comfortable vs compact.
- **Component base**: per stacks.md (shadcn/ui for React, Filament for Laravel admin, Material/Cupertino for Flutter…). If the environment has installed design skills, list them and offer to use them at the matching phase — propose, never auto-install.

## 6. Component decisions

Walk `components.md` — the option matrix. Grouped questions (layout/navigation, then data display, then actions & feedback), with previews for layout choices. For CRUD-framework apps (Filament, Django admin, Refine…) most of this collapses into the framework's theming options — decide the theme, skip the per-component questions the framework already answers.

## 6b. Public site (only if intake §1 flagged a public surface)

Per `web-presence.md`: which pages (landing, pricing, about, docs, blog, legal) · rendering (static/SSG vs SSR — must not be client-only) · CMS or in-repo MDX for content · SEO baseline confirmed (titles/meta/OG/sitemap/structured data) · Core Web Vitals budget · analytics + conversion events · forms and their bot protection · consent/cookie requirements by jurisdiction.

## 7. App essentials

The checklist of things every production app needs but nobody asks for — confirm each as in / out / later:

error tracking (Sentry-class) · logging convention · analytics/telemetry · i18n/localization · transactional email templates (welcome, reset, invite) · file upload handling + storage · global search · data export (CSV/PDF) · settings pages (user profile, org settings) · onboarding flow · billing/subscription (if SaaS) · notifications (in-app / email / push) · backups & migration strategy · legal pages (privacy/terms) if public · accessibility target · performance budget · browser/device support floor.

## 8. Standards & process

- **Testing bar**: recommend auth/tenancy paths + one integration test per module; not per-component unit suites.
- **Anything else non-negotiable** the user wants enforced.

## Output

A decision record (scratch file) with one line per question above: `decision — source (user / accepted-default / deferred:condition)`. Complete before leaving Phase 1.
