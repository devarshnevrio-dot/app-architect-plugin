# Design craft

Self-contained taste rules. Read before proposing an aesthetic direction (intake §5), before writing design-system.md, and before any design review. Owned by this skill — it depends on no other skill being installed. If specialist design skills *are* installed, load them on top; this is the floor, not the ceiling.

The core problem: generated UI converges on the same defaults, and those defaults are recognizable. A generated look isn't bad because it's ugly — it's bad because it's *anonymous*, and users read anonymous as untrustworthy.

## 1. Read the brief before writing anything

Infer the direction from what the user actually said — page kind, vibe words, audience, named references, brand assets — and **declare a one-line design read** before any code: *"Editorial B2B SaaS landing for technical buyers: restrained neutral base, one ink accent, dense type, motion only on scroll entry."* Without this, output defaults to purple gradients and three centered cards.

Named directions worth recognizing in a brief, each a set of committed constraints:
- **Minimal / editorial** (Linear, Notion register) — restrained palette, tight hierarchy, precision spacing; boldness spent on typography.
- **Soft** — lower contrast, generous whitespace, spring-style motion, rounded shapes.
- **Brutalist / Swiss** — raw structure, sharp contrast, typographic scale doing the work, minimal ornament.
- **Dense / cockpit** — data-first, compact rows, low chrome; the dashboard register.
- **Expressive / maximalist** — earns elaborate execution; more surface means more craft, never less.

Match execution effort to direction: minimal means *precision*, not less work.

## 2. Brief → design system map

If the brief names or reads as an established system, use the **official package** rather than approximating it: Material, Fluent, Carbon, Polaris, Atlassian, Primer, GOV.UK, USWDS, Bootstrap, Radix, shadcn/ui, Tailwind. Cross-check the stack profile in [`stacks.md`](stacks.md) for the right binding.

When the brief is aesthetic-only ("make it feel like Apple", "Stripe-ish"), say honestly that the result is a **web approximation of that feeling**, not that system — and build it from tokens, not by copying a competitor's page.

## 3. The three locks

Never relaxed. They are what keep a page coherent from section 1 to section 12:

- **Color lock** — one accent across the entire page. A warm-grey site does not grow a blue CTA in section 7.
- **Shape lock** — one corner-radius system per page: all-sharp, all-soft, or all-pill. A documented exception is allowed; an accidental mix is not.
- **Theme lock** — light, dark, or auto, decided once at page level. No mid-page flip into a different theme.

## 4. The ban list

Enforced on every output. Each of these is a tell that the page was generated.

**Copy**
- **Em-dashes and en-dashes, anywhere** — headlines, eyebrows, pills, body, quotes, attribution, captions, button text, alt text. Use a hyphen or restructure the sentence.
- Filler verbs: elevate, seamless, unleash, revolutionize. Poetic-humble labels ("Field notes", "Quietly trusted by").
- `John Doe` placeholders, invented perfect stats (99.99%), Acme/Nexus-class names.
- Two CTAs with the same intent under different labels. "Stage 1 / Stage 2" where the action should be named.

**Hero & section furniture**
- Section-numbering eyebrows: `00 / INDEX`, `001 · Capabilities`, `06 · how it works`. An eyebrow names its topic in plain language, or doesn't exist.
- Hero version labels (`V0.6`, `BETA`, `INVITE-ONLY`) unless the brief *is* a product launch.
- Hero decoration text strips: `BRAND. MOTION. SPATIAL.`, `TYPE / FORM / MOTION`, and other mono-caps strips at the hero base.
- Locale/city/time/weather strips (`Lisbon 14:23 · 18°C`).
- Version footers on marketing pages (`v1.4.2`, `Build 0048`, `last sync 4s ago`). Devtool fixtures aren't landing-page content.
- Scroll cues — "Scroll", down-arrows, "Scroll to explore". The visitor knows how scrolling works.
- Decorative status dots: zero by default; only for real semantic state, at most one per section.
- An eyebrow above every section (ration: at most one per three sections).

**Layout**
- Three-equal-card feature rows. Use 2-column zigzag, asymmetric grids, or scroll-pinned alternatives instead.
- `border-t` + `border-b` on every row of a long list or spec table. Reach for cards, tabs, scroll-snap pills, marquee, or carousel.
- Bento grid with an awkward empty cell. Centered hero on a dark mesh gradient. Zigzag repeated three or more times.
- `01 / 02 / 03` numbering on content that isn't sequential.

**Color**
- AI-purple and mesh-blob gradients. Neutral base plus one high-contrast accent instead. **LILA override**: purple is fine when the brand *is* purple.
- The cream + terracotta/brass "premium craft" cliché; near-black + one acid-green/vermilion accent.
- Accent above 80% saturation, gradient text on large headings, unlit neon glows, pure `#000000`/`#ffffff`, warm greys drifting cool within one project.

**Typography**
- Inter chosen by reflex rather than decision; `Fraunces`/`Instrument Serif` as the automatic "creative" pick.
- A lone serif word inside a sans headline. A second family used for emphasis (use italic or weight in the same family).
- Oversized H1 doing the job hierarchy should do.

**Assets**
- Div-based fake product UI: fake task lists, terminals, dashboards built from styled divs. Use real screenshots or generated images.
- Pills, labels, or tags floating on top of photos — put a caption directly below the image instead.
- Decorative photo-credit captions (`Field study no. 12 · Ines Caetano`). Real attribution to real photographers only.
- Hand-rolled decorative SVG illustrations, except a simple geometric mark or when the brief explicitly asks.

**Motion & code**
- `window.addEventListener('scroll')` driving animation. Use `useScroll` (Motion), GSAP ScrollTrigger, IntersectionObserver, or CSS scroll-driven animations.
- rAF loops writing to component state. Entrance from `scale(0)`. `ease-in` on entrances. `transition: all`. Spinners where a skeleton belongs. Anything animating forever.

## 5. Durable rules

**Typography** — pair a distinct display face with a plain body face deliberately · one strict scale, `clamp()` for fluid headings · measure 45-75 characters · body line-height 1.5-1.8 · hierarchy from weight + color + scale together, not size alone.

**Color** — neutral base (zinc/slate/stone) + one high-contrast accent beats an evenly distributed palette · semantic colors only semantic · WCAG AA minimum (4.5:1 body, 3:1 large), AAA for hero and long-form.

**Dark mode protocol** — dual-mode by default, designed rather than inverted: off-black surfaces and ~87%-opacity white text (never pure values) · shadows darker and more transparent · hierarchy parity (the same element ranks the same in both themes) · brand fidelity in both · contrast re-verified per theme.

**Spacing** — one mathematical base scale (4 or 8px), no arbitrary values · density is a deliberate dial · optical alignment wins over mathematical when they disagree.

**Motion** — every animation states its purpose (hierarchy, feedback, state change, spatial continuity); "looks cool" isn't one · under ~300ms for UI · never animate an action performed 100+ times a day · `ease-out` entrances and exits, `ease-in-out` on-screen movement, custom cubic-bezier over CSS defaults · springs for interruptible/gestural, transitions for fast-retriggering · animate `transform` and `opacity` only · popovers scale from the trigger's `transform-origin`, modals stay centered · `:active` press feedback at 0.95-0.98 · continuous values driven by motion values, never component state · `prefers-reduced-motion` drops movement, keeps opacity and color.

**Canonical scroll patterns** (reach for these instead of inventing): sticky-stack (pinned sections that swap), horizontal-pan (vertical scroll drives horizontal travel), scroll-reveal stagger (children entering on a delay). Implement with the scroll APIs above.

## 6. Hero discipline (landing pages)

- Fits the first viewport: headline ≤2 lines desktop, subtext ≤20 words and ≤4 lines, primary CTA visible without scrolling, top padding capped (~6rem desktop).
- Content budget of four text elements: eyebrow **or** brand strip (at most one) + headline + subtext + CTAs (one primary, at most one secondary). Trust strips, pricing teasers, feature bullets get their own sections.
- Logo walls sit directly under the hero, never inside it, using real brand SVGs with no category labels.
- Nav is one line at desktop, ≤80px tall (64-72 default) — condense or collapse rather than wrap.
- Spend boldness once: one signature element carries the risk, everything around it stays quiet.

Structure, copy, and SEO for public pages continue in [`web-presence.md`](web-presence.md).

## 7. Standard blocks

Recognized page blocks, each with a stated job: hero, feature, social-proof, pricing, CTA, footer, portfolio, transition, navigation. Vary the layout family between adjacent blocks — no family used more than twice per page.

## 8. Redesign protocol

On an existing app or site, **audit before touching anything**. Then pick a mode explicitly and say which:
- **Greenfield** — new surface, no constraints beyond brand.
- **Preserve** — keep structure and content, replace the visual layer.
- **Overhaul** — structure itself is in scope.

Never silently change: **URL structure, navigation labels, or form field names**. Each is a dependency for search rankings, muscle memory, saved links, and integrations — changing one is a decision the user makes, recorded in the plan's decision log, with redirects planned.

## 9. Pre-flight check

Every box passes honestly, or it doesn't ship:

- [ ] A one-line design read was declared and the output matches it
- [ ] The three locks hold: one accent, one radius system, one page theme
- [ ] No item from the ban list is present (copy checked for em-dashes and filler separately)
- [ ] Layout families varied; no family used more than twice
- [ ] Hero fits the viewport and respects its content budget
- [ ] All four states exist for every view: default, loading (skeleton), empty, error
- [ ] Contrast passes AA in both themes; focus states visible; keyboard reachable
- [ ] Motion purposeful, under budget, reduced-motion honored, no scroll listeners
- [ ] Real assets — no div-built UI, no placeholder names or invented stats
- [ ] Nothing left unfinished: no `TODO` comments, no stubbed sections, no "rest of implementation here"

No box, no ship. A design review that skips this check hasn't happened.
