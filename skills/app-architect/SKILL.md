---
name: app-architect
description: End-to-end application builder for any stack — Laravel, Node, Python/Django, Next.js/React, Flutter/React Native, or user-named. Fires when the user wants to build an app, dashboard, admin panel, SaaS, mobile app, internal tool, or API backend from scratch, redesign one, scaffold CRUD modules, or set up auth/RBAC/multi-tenancy. Interviews for every decision (platform, stack, auth, database, tenancy, modules, UI components), writes a full doc suite, generates a phased task list, then orchestrates multi-agent implementation.
---

# app-architect

Build or redesign an application end to end: **Intake → Docs → Tasks → Execution**. Decisions first, code last. Nothing gets implemented that isn't documented, and nothing gets documented that the user hasn't decided (or explicitly delegated to your recommendation). Stack-agnostic: the intake picks the platform and stack, and every later phase adapts to that choice.

The through-line is **one source of truth per decision**: every choice lands in exactly one doc, and the implementation phase treats those docs as the spec. DRY is enforced structurally — design tokens, a shared component layer, and per-entity resource definitions are built before any module, and modules may only consume them.

## The team & its memory

The skill runs a role team of agent definitions (installed alongside it in `~/.claude/agents/`): **app-orchestrator** (engineering lead — sequencing, arbitration), **app-designer** (UI/UX — owns design-system.md, design reviews), **app-developer** (builds to spec inside a boundary), **app-reviewer** (QA — verify/standards/security lenses). The main session is the architect and the user's counterpart: it runs intake, writes docs, and directs the team. Team mechanics — who is spawned when, how agents converse, how disagreements resolve — live in [`references/orchestration.md`](references/orchestration.md).

Memory has three layers, all file-based so any agent or future session inherits it:
- **Durable** — the repo `CLAUDE.md`: stack, how to run/test, conventions, gotchas learned. Created in Phase A; updated at the end of Phases B and E and whenever a convention is learned the hard way. This is what makes the team remember the project across sessions.
- **Working** — `docs/plans/<slug>.md`: task state, decision log, BLOCKED questions. Re-read before acting, updated the moment state changes.
- **Conversational** — a spawned agent keeps its context; continue it with SendMessage instead of respawning when follow-up relates to what it already knows.

## Phase 0 — Orient

1. Check `docs/plans/` for an existing plan covering this work. If one exists with unchecked phases, resume it instead of restarting intake.
2. Classify: **from-scratch** (empty or new repo) or **existing app** (build onto / redesign). For an existing app, audit first: detect the stack from the repo (composer.json, package.json, pyproject.toml, pubspec.yaml…), read the routes/pages, and list what exists before asking what should change. Then state the redesign mode — **greenfield**, **preserve** (structure stays, visual layer changes), or **overhaul** (structure in scope) — per [`references/design-craft.md`](references/design-craft.md) §8. URL structure, navigation labels, and form field names never change silently: each is a user decision with redirects planned, logged in the plan.
3. Load whatever installed skills match the domain (chart skills before chart decisions, platform skills for the chosen stack or deploy target) — they stack on top of this skill's own [`references/design-craft.md`](references/design-craft.md), which is the floor and needs nothing installed. Say which you loaded. If the environment has its own conventions (a repo or user CLAUDE.md), those override this skill's defaults.

Done when: you know scratch vs existing, and what already exists.

## Phase 1 — Intake

Read [`references/intake.md`](references/intake.md) and run the interview it defines. Rules:

- Batch questions with AskUserQuestion (up to 4 per call), in intake.md's order — platform before stack before components, because each answer constrains the next.
- **Always lead with a recommendation.** Every question's first option is your recommended default with "(Recommended)" and a one-line why. The user should be able to accept defaults all the way through and get a coherent, current-best-practice app for their chosen stack.
- For UI choices, use the option matrix in [`references/components.md`](references/components.md), with `preview` mockups where layout is being chosen, and the taste rules in [`references/design-craft.md`](references/design-craft.md) for anything aesthetic. For CRUD-heavy apps, walk [`references/crud.md`](references/crud.md) — often a stack's CRUD framework replaces most bespoke UI work. If the project has a public surface (landing/marketing/docs), walk [`references/web-presence.md`](references/web-presence.md) for its structure, SEO, and conversion decisions.
- For stack/library choices, recommend from [`references/stacks.md`](references/stacks.md) — never from memory alone; verify a library is current before recommending it.
- If an answer invalidates an earlier one, surface the conflict immediately, don't silently keep both.
- Spawn research subagents (per [`references/orchestration.md`](references/orchestration.md)) only for questions the references can't answer.

Done when: **every section of intake.md has a recorded decision** — chosen by the user, accepted as your recommended default, or explicitly deferred with a named revisit point. Keep the running record in a scratch file; it becomes the docs in Phase 2.

## Phase 2 — Documentation

Write the doc suite from the intake record, using the templates in [`references/docs-templates.md`](references/docs-templates.md):

- `docs/plans/<slug>.md` — the plan: spec summary, phases, task list (filled in Phase 3).
- `docs/architecture.md` — stack, repo layout, backend structure, database schema, resource definitions for CRUD entities, auth/RBAC/tenancy model, API conventions, integrations.
- `docs/design-system.md` — tokens (colors light+dark, typography, spacing, radii), component inventory with the chosen style per component, layout/navigation patterns, icon set, motion rules. Written against [`references/design-craft.md`](references/design-craft.md) — its pre-flight check is part of this doc's definition of done.
- `docs/coding-standards.md` — naming, file organization, the DRY contract, error/loading/empty-state conventions, testing bar.

Rules: each decision appears in exactly one doc (cross-reference, don't duplicate). Convert every accepted recommendation into a definite statement — docs contain decisions, not options. Anything deferred gets a `DEFERRED:` marker with its revisit condition.

Done when: every intake decision is traceable to one doc line, and the user has confirmed the doc suite (present a short summary of the key calls, not the full docs, and ask for sign-off).

## Phase 3 — Task breakdown

Fill the task list in `docs/plans/<slug>.md`:

- **Phase A — Scaffold**: repo setup, tooling, **CI pipeline** (lint + typecheck + tests on every push — day one, per [`references/shipping.md`](references/shipping.md)), git discipline established (branch per phase, commit per task, main always deployable), DB + migrations, auth wired end to end (one protected screen proves it).
- **Phase B — Foundation**: design tokens, app shell (navigation/layout), the shared component layer (every component named in design-system.md), the CRUD resource pattern for one exemplar entity, seed data. No module starts before this phase is checked.
- **Phase C — Modules**: one task group per module, each a vertical slice (DB → API → UI), independently buildable, explicitly listing which shared components/resources it consumes.
- **Phase D — Cross-cutting**: access-control enforcement sweep, notifications wiring, empty/error/loading states audit, responsive (or device-size) pass, the app-essentials items from intake §7.
- **Phase E — Review**: design review against design-system.md, code review against coding-standards.md, security review of auth/tenancy paths.
- **Phase F — Ship**: per [`references/shipping.md`](references/shipping.md) — staging + production environments, deploy pipeline, production data strategy (migrations rehearsed, backups restore-tested), the human-only-steps checklist for the user (DNS, store accounts, credentials), the verified pre-launch checklist, and ship docs (README, API reference, user guide).

Each task carries: what it delivers, files it touches, which doc section specs it, and whether it can run in parallel with its siblings. Done when: every requirement in the docs maps to a task, and no task depends on an undocumented decision.

## Phase 4 — Execution

Run the plan phase by phase per [`references/orchestration.md`](references/orchestration.md) — it defines the model policy, the mandatory subagent briefing, parallelism caps, and token discipline. Three modes; pick by how hands-off the user wants to be:

- **Interactive** (default): the main session drives. Phases A/B built sequentially here; Phase C fans out one subagent per module in parallel via the Agent tool; every subagent's output is verified against the docs before its task is checked.
- **Graph**: for Phases C–E, invoke the Workflow tool with `scriptPath` pointing at [`references/build-workflow.js`](references/build-workflow.js) — a deterministic build→verify→fix pipeline per module, cross-cutting sweeps, then a 3-lens review panel with arbitration. Assemble its `args` (module list with specRef/files/consumes, doc paths, cross-cutting list) from the docs. Use when there are 3+ modules or the user asked for orchestrated execution.
- **Continuous**: the user wants it fully hands-off ("keep going until done", "run it in loops"). Spawn the `app-orchestrator` agent (in `~/.claude/agents/`) with the plan slug and repo root — it loops plan-read → execute-next-phase → verify → check-boxes until done, running the graph itself for C–E, and marks anything needing a human decision as `BLOCKED` in the plan file instead of stalling. On its report, surface BLOCKED questions to the user, answer them into the docs, and respawn it to continue.

In every mode: the plan file is the shared state — boxes checked as tasks verify, decision changes written to the doc first, then the code. And in every mode, **demo checkpoints**: after Phase B (the shell + shared components) and after each module, show the user the real thing — a screenshot or short GIF of the running UI — so a wrong direction costs one module, not the whole build. Verification is runtime, not read-only: a web module's happy path gets clicked through in a real browser before its box is checked.

Phase F runs interactively regardless of mode — its human-only steps (DNS, credentials, store accounts) need you and the user in a loop, per shipping.md.

Done when: every task in the plan is checked, Phase E's reviews pass, and Phase F's pre-launch checklist is verified against the deployed app. Then update the repo `CLAUDE.md` with anything the build taught (run/test/deploy commands, conventions, gotchas) — the project's durable memory for the next request — and offer the standing ops routine from shipping.md.

## Phase M — Updates & maintenance

For any request after the initial build ("add a module", "change how X works", "fix this", "make it faster") against an app this skill built (the doc suite exists):

1. **Mini-intake**: only the questions the change actually raises — check the docs first; most answers already exist. A one-line bugfix skips intake entirely: just fix it, root cause, and note it in the plan's decision log.
2. **Doc delta first**: update the affected doc sections (a new entity gets a resource definition; a new module gets permission-matrix rows; a design change edits design-system.md). The docs stay the source of truth forever — code change without doc change is the failure mode that rots the whole system.
3. **Tasks**: append a new phase to the existing plan file (or a new `docs/plans/<slug>.md` for a large effort).
4. **Execute** per Phase 4, same modes, same team, same verification bar. New modules copy the CRUD exemplar; changed shared components trigger a check of every consumer; changes touching money, auth, or a widely-consumed component go behind a feature flag (shipping.md) and deploy through staging first.

If the standing ops routine is running, its findings land here too: each becomes a Phase M item, triaged like any other request.

This phase is why the team can *manage* an app, not just build it — every future request lands on current docs and accumulated memory instead of archaeology.
