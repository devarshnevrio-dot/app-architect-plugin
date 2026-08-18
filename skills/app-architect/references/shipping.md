# Shipping (Phase F)

Everything between "the code works" and "the app is live and watched". Tasks from here go into the plan as Phase F — except CI, which belongs in Phase A: lint + typecheck + tests running on every push from the first commit, so green CI is part of every task's definition of done, never a launch-week retrofit.

## Environments

- Two beyond local: **staging** (deployed from main, seeded with realistic fixture data for demos) and **production**. Config via env vars only; secrets live in the platform's secret store, never in the repo. `.env.example` stays current — it's part of the docs.
- Staging gets the same migrations, same pipeline, same error tracking as prod. It exists to make deploy problems boring before they're urgent.

## Deploy targets per stack

| Stack | Default recommendation | Alternatives |
|---|---|---|
| Laravel | Forge or Laravel Cloud | Vapor (serverless), Docker on VPS |
| Next.js/React | Vercel | Cloudflare, Netlify |
| Node backend | Railway / Fly.io / Render | Docker on VPS |
| Django/FastAPI | Railway / Fly.io / Render | Docker on VPS |
| Mobile (Expo) | EAS Build + Submit → TestFlight / Play Console | Fastlane for bare RN/Flutter |
| Flutter | Fastlane → TestFlight / Play Console | Codemagic |

Verify the target against current docs at ship time; platforms change pricing and features. Load the matching platform skill if one is installed.

## Production data

- Migrations are **forward-only** and rehearsed on staging against prod-like data before running in prod; every destructive migration ships with its rollback plan written down first.
- Backups automated from day one in prod — and **restored once on staging to prove they work**. An unrestored backup is a hope, not a backup.

## Human-only steps

DNS, domain purchase, store developer accounts, payment-provider activation, OAuth app registrations, production API keys: the agent cannot do these. Don't leave them as BLOCKED rot — generate a guided, ordered checklist (use an installed wizard-type skill if available, otherwise a numbered doc with exact URLs and what to paste where), hand it to the user, and wire in each credential as it arrives.

## Pre-launch checklist

Each item **verified by observation**, never assumed:

- [ ] Error tracking receives a deliberately thrown test event from prod
- [ ] Transactional email arrives from prod; SPF/DKIM/DMARC pass
- [ ] Rate limits actually return 429 when hammered
- [ ] Auth flows walked in prod: signup, login, reset, invite (multi-tenant)
- [ ] A restored backup booted the app
- [ ] Security headers present (scan it); HTTPS forced; debug mode off
- [ ] Performance budget from intake met — run a perf audit (web-perf-type skill if installed) against the deployed app, not localhost
- [ ] Legal pages live if public; analytics receiving events if chosen
- [ ] Public site only (per web-presence.md): staging confirmed `noindex` while prod is indexable · sitemap submitted to search console · OG preview rendering correctly in a real share · Core Web Vitals measured on the deployed page · structured data validated
- [ ] Health-check endpoint up and monitored (platform monitor or uptime service)

## Ship docs

Generated from the doc suite at the end of Phase F, for humans:
- **README**: what the app is, local setup, test, deploy — the repo CLAUDE.md's human twin.
- **API reference**: from the OpenAPI schema where the stack emits one (FastAPI, django-ninja, NestJS); skip hand-written API docs otherwise unless there are external consumers.
- **User guide**: one short page per module from its spec section — what it does, who can do it.

## Post-ship ops

- Offer a **standing ops routine** (scheduled agent / cron, if the environment supports it): periodically check the error tracker, CI status, and uptime monitor; append anything found as tasks in the plan file. This turns Phase M from reactive to standing.
- Risky Phase M changes (touching money, auth, or a shared component with many consumers) go behind a **feature flag** — the stack's simplest mechanism (env var or a flags table), not a flags SaaS until scale demands it.
