# Multi-agent orchestration

Rules for every subagent spawned by this skill — research scouts in Phase 1 as much as builders in Phase 4.

## The team

Role agents installed with this skill (fall back to general-purpose agents with the same briefs if they're missing):

| Role | Agent | Spawned for | Decides? |
|---|---|---|---|
| Architect / user counterpart | main session | intake, docs, task breakdown, directing everyone | yes |
| Engineering lead | `app-orchestrator` | continuous mode: whole-plan execution | yes |
| UI/UX designer | `app-designer` | design-system content (Phase 2), design reviews (Phase E) | yes, on visuals |
| Developer | `app-developer` | module builds, fixes, sweeps (Phases A–D) | no — builds to spec |
| QA reviewer | `app-reviewer` | verify builds, standards & security reviews | no — finds, doesn't fix |

**Conversation**: agents keep their context — continue one with SendMessage instead of respawning whenever the follow-up relates to what it already knows: a failed verification goes back to the same developer with the findings; a question about a review goes to the reviewer who wrote it. Respawn fresh only for unrelated work. Agents don't message each other directly; the director (main session or app-orchestrator) is the hub — it relays a reviewer's findings to the developer and the developer's pushback to the reviewer.

**Disagreement**: developer disputes a finding, or designer and reviewer conflict → the director rules from the doc line in question. If the doc itself is ambiguous, that's a doc bug: fix the doc (or mark BLOCKED for the user if it's a product call), then re-judge. Findings are never settled by whoever argued last.

## Model policy

Set `model:` explicitly on **every** Agent call — an omitted model inherits the parent and silently overcharges. If the environment defines its own model policy (user or repo CLAUDE.md), that wins; otherwise:

- **Strong tier** (opus): anything that *decides* — architecture calls, plan authoring, security/tenancy/money paths, final verdict on review findings.
- **Mid tier** (sonnet): anything that *reads or executes a decided spec* — scouts, doc summarizers, diff reviewers, and Phase C module builders (the docs already made the decisions; building to spec is execution, not judgment). The mid tier is the floor for anything that reads code.

## Token discipline

The cost driver is tokens through the parent context, not agent count:

- **Delegate reading, keep conclusions.** Scouts return findings ≤ ~20 lines, never file dumps. Builders return a change summary + files touched, never diffs pasted into the parent.
- One grep beats one agent — don't spawn to find a symbol.
- Caps: **4 scouts** per research question set, **1 builder per module** in Phase C, **3 reviewers** per review pass, **1 skeptic** per plan. Exceeding a cap requires saying why first.
- Don't re-read what a subagent verifiably produced; do spot-check its claims against the code before checking a task off — a subagent's claim is a lead, not a fact.

## The mandatory brief

A subagent starts blank. Every prompt carries all six:

1. **Read first** — exact paths: repo `CLAUDE.md`, `docs/plans/<slug>.md`, `docs/architecture.md` + `docs/design-system.md` + `docs/coding-standards.md` (or the specific sections), and the in-scope files. Named, never "the relevant files".
2. **Where we are** — which phase, what's already built (esp. the shared component layer it must consume), what deliberately isn't.
3. **The job** — one sentence + hard boundary: which files/modules it must NOT touch.
4. **The rules that bite here** — quote the 2-3 standards this task can actually violate. For builders that is almost always: the DRY contract (consume shared components, define none), the tenancy scope helper, and the permission matrix rows for its module.
5. **What to return** — the shape, explicitly. Findings with file:line for reviewers; changed-files list + how to verify for builders.
6. **What's already known** — decisions already made, dead ends already ruled out, so it doesn't rediscover and re-bill.

## Phase choreography

- **Phases A & B**: sequential, main session builds (small, foundational, every later agent depends on them). At most one scout for unknowns.
- **Phase C**: fan out one builder per module **in parallel** (single message, multiple Agent calls). Modules were sliced to be independent in Phase 3 — if two modules must touch the same file, that file belongs in Phase B; fix the plan, don't serialize the agents. If builders run concurrently in the same working tree and conflict risk is real, use worktree isolation.
- After each builder returns: verify against its module's spec section, run the app/tests, then check the task off **and commit** (one commit per task, referencing the task ID — per the git discipline in coding-standards.md). Broken result → send the same agent a follow-up message with the failure (it keeps its context) rather than spawning fresh.
- **Demo checkpoints**: after Phase B and after each module verifies, capture a screenshot (or short GIF for a flow) of the running UI into `docs/demos/` and surface it to the user. Course-correction after one module is cheap; after ten it's a rebuild.
- **Phase D**: main session or one Sonnet sweeper per cross-cutting concern.
- **Phase F**: interactive — the director works through shipping.md with the user in the loop for human-only steps (DNS, credentials, store accounts). Deploy and checklist-verification tasks can delegate to a developer agent; the checklist sign-off is a decision and stays with the director.
- **Phase E**: up to 3 reviewers in parallel — design review vs design-system.md, code review vs coding-standards.md, security review of auth/tenancy against the permission matrix. Opus arbitrates their findings; confirmed findings become fix tasks.
- Long-running or many-module builds: track progress by checking boxes in the plan file — it is the shared state all agents and future sessions resume from.

## Graph & continuous modes

- **Graph**: `build-workflow.js` (this folder) encodes phases C–E as a deterministic workflow — per-module build→verify→one-fix-retry pipeline (no barrier between modules), then sweeps, then the 3-lens review with Opus arbitration. It enforces the model policy and the six-point brief itself; the caller only supplies args from the docs. Pass `isolate: true` when parallel builders could touch the same files.
- **Continuous**: the `app-orchestrator` agent (`~/.claude/agents/app-orchestrator.md`) wraps the whole execution in a loop with the plan file as its resumable state. It never asks the user — it marks `BLOCKED: <question>` tasks and keeps going on everything independent. Killed at any point, a fresh spawn resumes from the plan file.
- Both modes still end at the same bar: a task is done when its "delivers" line verifies against the running app, not when an agent says so.
