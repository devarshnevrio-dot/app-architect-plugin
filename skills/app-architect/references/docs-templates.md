# Doc suite templates

Phase 2 output. Four files, one source of truth per decision — a fact lives in exactly one doc and the others link to it. Docs state decisions, never options ("Auth is Better-Auth with email+Google", not "we could use…"). Deferred items keep a `DEFERRED: <revisit condition>` marker.

If the target repo has its own doc conventions (a CLAUDE.md that says where docs live), those win over these paths.

## `docs/plans/<slug>.md` — the plan

```markdown
# <Project name>

## Summary
One paragraph: what the app is, for whom. Links to the three docs below.

## Scope
In: <module list>. Out (this effort): <explicitly excluded things>.

## Phases
### Phase A — Scaffold
- [ ] A1. <task> — delivers: <observable result> · spec: architecture.md §<x> · parallel: no
...
### Phase B — Foundation
...
(Phases C, D, E per SKILL.md Phase 3. Every task: delivers / spec-ref / parallel-ok.
Each task's "delivers" is its acceptance check — phase E re-verifies against it.)

## Decision log
Date-stamped list of decisions changed after sign-off, each with why.
```

## `docs/architecture.md`

Sections: **Stack** (table: concern → choice → why, from stacks.md picks) · **Repo layout** (monorepo decision, directory tree of the intended structure) · **Database** (entity list, relationships, tenancy strategy, migration tool, conventions: id type, timestamps, soft-delete) · **Resources** (one crud.md resource definition per CRUD entity — fields, list config, access, hooks; the single source every layer derives from) · **Auth** (provider, login methods, session strategy, the auth flow end to end) · **Access control** (role list, permission matrix: module × role → allowed operations; where enforcement lives — middleware/query-scope/UI-hiding as three named layers) · **API conventions** (shape, error format, validation location) · **Integrations** (each: provider, what it does, env vars needed) · **Environments & deployment**.

The permission matrix is the RBAC source of truth — the enforcement sweep in Phase D checks code against this table.

## `docs/design-system.md`

Sections: **Direction** (one paragraph + reference apps + the committed constraints from design-craft.md: the one accent, the type pairing, the density dial) · **Tokens** (color palette light+dark incl. semantic colors, expressed in the stack's token medium — CSS variables / Tailwind config / Flutter ThemeData / Filament theme; typography: fonts, scale; spacing scale; radii; shadows) · **Layout** (the chosen shell: sidebar/header decisions from components.md, with behavior notes) · **Component inventory** (one row per shared component: name, variants, the chosen style, states it must support) · **Charts** (types used, palette mapping, shared chart-theme rules) · **Iconography** (set, sizes) · **Motion** (durations/easing tokens, what animates, reduced-motion) · **States** (empty/loading/error patterns per the components.md decisions).

The component inventory is Phase B's task list — every row becomes a build task.

If the project has a public surface, add **`docs/web-presence.md`**: page list with the argument each landing section makes, copy direction, SEO baseline (title/meta/OG patterns, structured-data types per page kind, sitemap/robots strategy), rendering choice, Core Web Vitals budget, and the tracked conversion events — all from `references/web-presence.md`.

## `docs/coding-standards.md`

Sections: **Structure** (where things live: shared components vs module code; naming conventions) · **The DRY contract** (verbatim: "Every UI element with a shared definition — button, card, table shell, modal, toast, form field, empty state — is one component with variants in the shared layer. A module defining its own is a review-blocking violation.") · **Data access** (the tenancy scope helper is the only path to tenant data) · **Errors & states** (which layer handles what) · **Testing bar** (from intake §8, plus: one E2E happy-path smoke test per module, run in CI) · **Git discipline** (defaults unless the user has their own: branch per phase, commit per task referencing the task ID, PR per module with review findings attached, main always deployable, green CI part of every task's definition of done).

This file is the review checklist for Phase E and the standards excerpt quoted in every subagent brief.
