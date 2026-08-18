# app-architect

A full software team as a Claude Code plugin. Describe an application; get requirements interviewed, documented, planned, built by parallel agents, reviewed, and shipped.

Works with any stack: Laravel, Node/TypeScript, Python (Django/FastAPI), Next.js/React, Flutter, React Native.

## Install

```
/plugin marketplace add <your-github-username>/app-architect-plugin
/plugin install app-architect
```

Restart Claude Code. The skill fires on its own when you describe an app to build.

Manual install instead: copy `skills/app-architect/` into `~/.claude/skills/` and the four files in `agents/` into `~/.claude/agents/`.

## Use

Just describe what you want:

> Build me a multi-tenant SaaS dashboard for managing client invoices, Laravel, with roles.

> I need an internal admin panel over our Postgres database, Django.

> Build a landing page and waitlist for my product.

The skill runs four phases. It asks, you answer (every question leads with a recommended default you can accept):

1. **Intake** — platform, stack, auth, RBAC, tenancy, modules, database, design direction, component styles, app essentials.
2. **Docs** — writes `docs/architecture.md`, `docs/design-system.md`, `docs/coding-standards.md`, and a plan at `docs/plans/<slug>.md`. You sign off.
3. **Tasks** — a phased plan: scaffold, foundation, modules, cross-cutting, review, ship.
4. **Execution** — builds it. Three modes: interactive, graph (parallel agents via a workflow), or continuous (hands-off until done).

After v1 ships, the same setup handles every change request against the current docs (Phase M).

## The team

| Agent | Role |
|---|---|
| `app-orchestrator` | Engineering lead. Runs a signed-off plan hands-off, arbitrates findings, marks blockers. |
| `app-designer` | Owns the design system. Sets tokens and component specs, reviews built UI. |
| `app-developer` | Builds one scoped slice to spec, inside a file boundary. |
| `app-reviewer` | QA. Re-runs verification for real, reviews standards, traces auth and tenancy paths. |

The main session is the architect: it interviews you, writes the docs, and directs the team.

## What's inside

`skills/app-architect/references/`

- `intake.md` — the questionnaire, ordered so each answer constrains the next
- `stacks.md` — per-stack library recommendations (auth, ORM, UI kit, tables, charts, jobs)
- `crud.md` — CRUD framework choice per stack, and the resource-definition pattern
- `components.md` — the UI option matrix (layout, sidebar, header, tables, modals, toasts, states)
- `design-craft.md` — self-contained taste rules: brief inference, the three locks, the anti-slop ban list, dark-mode protocol, motion rules, redesign protocol, pre-flight check
- `web-presence.md` — landing page structure, copy, SEO, Core Web Vitals, conversion
- `docs-templates.md` — the doc suite templates
- `orchestration.md` — team mechanics, model policy, agent caps, token discipline
- `shipping.md` — CI, environments, deploy targets, pre-launch checklist, ops
- `build-workflow.js` — the parallel build/verify/review graph

## Principles

- **Decisions before code.** Nothing is built that isn't documented; nothing is documented the user didn't decide.
- **One source of truth per decision.** Docs are the spec, forever — including for changes after launch.
- **DRY structurally.** Tokens, a shared component layer, and resource definitions exist before any module; modules only consume them.
- **Verification is runtime.** A task is done when the app demonstrably does it, not when an agent says so.

## Customizing

Every file is plain markdown — edit it. Repo or user `CLAUDE.md` conventions override the skill's defaults. To change house style, edit `design-craft.md`; to change library defaults, edit `stacks.md`.

MIT.
