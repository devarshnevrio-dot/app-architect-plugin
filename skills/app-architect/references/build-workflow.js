export const meta = {
  name: 'app-build',
  description: 'Graph-execute an app build from the doc suite: parallel module builders with verify, cross-cutting sweeps, 3-lens review with arbitration',
  whenToUse: 'Phase C-E of the app-architect skill, after docs are signed off and Phases A-B (scaffold + foundation) are built',
  phases: [
    { title: 'Modules', detail: 'one builder per module → verify → one fix retry', model: 'sonnet' },
    { title: 'Cross-cutting', detail: 'one sweep per concern' },
    { title: 'Review', detail: 'design / standards / security lenses → arbitration' },
  ],
}

// args: {
//   slug: 'plan slug',
//   repoRoot: '/abs/path',
//   docs: { plan, architecture, designSystem, standards },   // abs paths
//   modules: [{ name, specRef, files: 'files/dirs this module owns', consumes: 'shared components it uses' }],
//   crosscutting: ['RBAC enforcement sweep per architecture.md permission matrix', ...],
//   known: 'decisions already made, dead ends ruled out',
//   isolate: false,   // true → worktree per module builder when modules share files
//   team: true,       // false → generic agents (when app-developer/app-reviewer/app-designer files aren't installed)
// }

const useTeam = args.team !== false
const dev = useTeam ? { agentType: 'app-developer' } : {}
const qa = useTeam ? { agentType: 'app-reviewer' } : {}
const dsg = useTeam ? { agentType: 'app-designer' } : {}

const d = args.docs
const readFirst = `Read first, in this order: ${args.repoRoot}/CLAUDE.md (if present), ${d.plan}, ${d.architecture}, ${d.designSystem}, ${d.standards}.`
const rules = `The rules that bite here: (1) the DRY contract in ${d.standards} — consume the shared component layer, define no new button/card/table/modal/toast/form-field; (2) all tenant data access goes through the tenancy scope helper named in ${d.architecture}; (3) obey the permission matrix rows in ${d.architecture} for the module you touch.`

function builderBrief(m) {
  return `${readFirst}
Where we are: Phases A (scaffold) and B (foundation: tokens, app shell, shared component layer, seed data) are BUILT. You are one of several parallel Phase C module builders.
The job: implement the "${m.name}" module end to end (DB → API → UI) exactly as specified in ${m.specRef}. Hard boundary: touch ONLY ${m.files}; do not modify shared components, other modules, schema owned by others, or config.
${rules}
Shared components you consume (already exist): ${m.consumes}.
What's already known: ${args.known}
Include one E2E happy-path smoke test for the module, wired into the repo's test setup so CI runs it.
Return: a list of files created/changed (paths only), how to verify the module works (exact commands / URL to open), and any spec ambiguity you hit with the assumption you made. No diffs, no file contents.`
}

function verifyBrief(m, buildReport) {
  return `${readFirst}
You are a verifier for the "${m.name}" module, just built by another agent. Its report: ${JSON.stringify(buildReport)}
The job: check the implementation in ${m.files} against its spec (${m.specRef}) and the standards. Actually read the code AND run the verification steps the report gives — a builder's claim is a lead, not a fact. Runtime beats reading: start the app and exercise the module's happy path for real (browser tools if available, curl for APIs); confirm the module's E2E smoke test exists and passes. Capture a screenshot of the working UI to ${args.repoRoot}/docs/demos/ if the module has one.
${rules}
Return findings only: each with file:line, what is wrong, which doc line it violates. Empty list if clean.`
}

const VERDICT = {
  type: 'object', additionalProperties: false,
  properties: {
    pass: { type: 'boolean' },
    findings: { type: 'array', items: { type: 'object', properties: {
      file: { type: 'string' }, issue: { type: 'string' }, docRef: { type: 'string' } }, required: ['file', 'issue'] } },
  }, required: ['pass', 'findings'],
}

const iso = args.isolate ? { isolation: 'worktree' } : {}

phase('Modules')
if (budget.total) log(`token target set: ${Math.round(budget.remaining() / 1000)}k remaining at start of Modules`)
const moduleResults = await pipeline(
  args.modules,
  (m) => agent(builderBrief(m), { label: `build:${m.name}`, phase: 'Modules', model: 'sonnet', ...dev, ...iso }),
  async (report, m) => {
    if (report == null) return { module: m.name, status: 'builder-failed' }
    const v = await agent(verifyBrief(m, report), { label: `verify:${m.name}`, phase: 'Modules', model: 'sonnet', schema: VERDICT, ...qa })
    if (!v || v.pass) return { module: m.name, status: 'built', report }
    // one fix retry with the findings; still failing → surface, don't loop forever
    const fixed = await agent(`${builderBrief(m)}
A verifier found these violations in your module — fix exactly these, nothing else: ${JSON.stringify(v.findings)}`,
      { label: `fix:${m.name}`, phase: 'Modules', model: 'sonnet', ...dev, ...iso })
    const v2 = await agent(verifyBrief(m, fixed), { label: `reverify:${m.name}`, phase: 'Modules', model: 'sonnet', schema: VERDICT, ...qa })
    return { module: m.name, status: v2 && v2.pass ? 'built' : 'needs-attention', findings: v2 ? v2.findings : v.findings }
  }
)

phase('Cross-cutting')
const sweeps = await parallel((args.crosscutting || []).map(c => () =>
  agent(`${readFirst}
Where we are: all Phase C modules are built. You run one Phase D cross-cutting sweep.
The job: ${c}. Apply fixes directly where the violation is unambiguous; list ambiguous cases instead of guessing.
${rules}
Return: fixes applied (file:line each) and ambiguous cases needing a human decision.`,
    { label: `sweep:${c.slice(0, 30)}`, phase: 'Cross-cutting', model: 'sonnet', ...dev })))

phase('Review')
if (budget.total) log(`${Math.round(budget.remaining() / 1000)}k tokens remaining entering Review`)
const lenses = [
  { key: 'design', vs: `${d.designSystem} plus the app-architect skill's references/design-craft.md`, ask: 'visual/UX fidelity: tokens used (no hardcoded colors/spacing), component inventory respected, states (empty/loading/error) present, and the design-craft.md pre-flight check — no slop tells, one accent/radius/type pairing, layout families varied, contrast passing, motion purposeful' },
  { key: 'standards', vs: d.standards, ask: 'code standards: DRY contract, structure/naming, error handling conventions' },
  { key: 'security', vs: d.architecture, ask: 'auth/tenancy: every route enforces the permission matrix, all tenant queries scoped, no data leaks across tenants' },
]
const reviews = await parallel(lenses.map(l => () =>
  agent(`${readFirst}
The job: review the entire implemented app in ${args.repoRoot} through ONE lens only — ${l.ask} — against ${l.vs}. Read the code; do not fix anything.
Return findings only: file:line, what is wrong, which doc line it violates, severity high/medium/low.`,
    { label: `review:${l.key}`, phase: 'Review', model: 'sonnet', ...(l.key === 'design' ? dsg : qa) })))

const verdict = await agent(`You are the arbiter. Three reviewers examined an application build against its docs. Their raw findings:
${JSON.stringify(reviews.filter(Boolean))}
The job: for each finding, judge from the cited doc line whether it is a real violation or noise; dedupe overlaps. This is a decision task — be strict on security/tenancy findings, lenient on taste.
Return: confirmed findings ranked by severity, each with file, issue, docRef, severity.`,
  { label: 'arbitrate', phase: 'Review', model: 'opus', schema: {
    type: 'object', properties: { confirmed: { type: 'array', items: { type: 'object', properties: {
      file: { type: 'string' }, issue: { type: 'string' }, docRef: { type: 'string' }, severity: { type: 'string' } },
      required: ['file', 'issue', 'severity'] } } }, required: ['confirmed'] } })

const failed = moduleResults.filter(Boolean).filter(r => r.status !== 'built')
if (failed.length) log(`${failed.length} module(s) need attention: ${failed.map(f => f.module).join(', ')}`)

return {
  modules: moduleResults.filter(Boolean),
  sweeps: sweeps.filter(Boolean),
  confirmedFindings: verdict ? verdict.confirmed : [],
}
