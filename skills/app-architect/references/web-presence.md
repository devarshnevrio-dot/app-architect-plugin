# Marketing site, landing pages & SEO

For the public surface: landing page, marketing site, docs site, blog — whatever sits in front of the app. Load this when intake §1 says the project includes a public site, or when the request is a landing page on its own. Visual rules come from [`design-craft.md`](design-craft.md); this file is structure, conversion, and findability.

## Page structure

A landing page is one argument, told in order. Sections earn their place by moving the visitor one step; anything that doesn't gets cut:

1. **Hero** — what it is, who it's for, why it matters, in one headline a stranger understands without context. One primary CTA (repeated later, never competing with a second CTA of equal weight). A real product visual — screenshot, short loop, or interactive demo — beats an abstract illustration.
2. **Proof** — logos, numbers, testimonials with real names/faces, or a live metric. Directly under the hero: the claim, then evidence for it.
3. **How it works** — three to four steps, each one sentence, ideally shown rather than described.
4. **Value / features** — grouped by outcome, not by feature name. Each block: the benefit as heading, the mechanism as body, a visual when it clarifies.
5. **Objection handling** — pricing, security/compliance, integrations, migration effort — whatever the buyer actually stalls on.
6. **FAQ** — real questions from sales/support, not invented ones. Doubles as long-tail SEO surface.
7. **Closing CTA** — restate the offer; make the next step obvious and low-risk.

Rules: one idea per section · scannable (a reader taking only headings still gets the argument) · specific copy over superlatives ("deploy in 4 minutes" beats "blazing fast") · every claim survivable in a demo.

## Copy

- Write for one named reader, in their words — mirror the language they use, not internal jargon.
- Benefit first, mechanism second, feature name last.
- Cut hedges and filler ("simply", "seamlessly", "revolutionary", "in today's fast-paced world"). If a sentence would survive on a competitor's site unchanged, it says nothing.
- No em-dashes or en-dashes anywhere in output copy (design-craft.md §4) — hyphen or restructure.
- Buttons state the action and its outcome ("Start free trial", not "Submit" / "Learn more").

## SEO essentials

**Technical (non-negotiable, all sites)**
- One `<h1>` per page; headings nest in order.
- Unique `<title>` (~55-60 chars) and meta description (~150-160) per page, written for a human scanning results.
- Canonical URL on every page; consistent trailing-slash and www policy.
- `sitemap.xml` and `robots.txt` generated, not hand-maintained.
- Open Graph + Twitter card tags with a real OG image per page type — this is what social/chat previews use.
- Structured data (JSON-LD) matching page type: `Organization`, `Product`/`SoftwareApplication`, `FAQPage`, `Article`, `BreadcrumbList`.
- Semantic HTML and real anchor `href`s — a JS-only click target is invisible to crawlers.
- Descriptive alt text on meaningful images; empty alt on decorative ones.
- Clean, stable URL slugs (`/pricing`, `/blog/<slug>`); redirect (301) anything you rename.
- `hreflang` if multilingual; `noindex` on staging — verify staging is not indexable before it ships.

**Rendering** — marketing pages must be server-rendered or static (SSG/SSR/ISR), never client-only. In app-in-a-subpath setups, keep the marketing routes on the static path.

**Performance is SEO** — Core Web Vitals gate rankings: LCP under 2.5s (usually the hero image — optimize format/size, preload it, never lazy-load it), CLS under 0.1 (explicit width/height on images, reserve space for embeds, `font-display: swap` with a matched fallback metric), INP under 200ms. Verify against the deployed page, not localhost; use a perf-audit skill if installed.

**Content SEO** — one page per intent, not one page listing everything · title/H1/first paragraph agree on the topic · internal links between related pages with meaningful anchor text · a blog or docs section only if someone will actually maintain it.

**Analytics & verification** — search console verified, sitemap submitted, analytics firing, conversion events defined before launch (otherwise the launch teaches you nothing).

## Accessibility (also SEO)

Keyboard-reachable everything, visible focus states, contrast at WCAG AA (4.5:1 body / 3:1 large), labeled form fields, `prefers-reduced-motion` respected, landmark elements (`header`/`nav`/`main`/`footer`). Screen-reader-correct markup is crawler-correct markup — the same work pays twice.

## Conversion plumbing

Forms ask the minimum (email alone converts better than five fields), validate inline, show a real success state, and never lose input on error. Every CTA has one tracked event. Bot protection on public forms (a Turnstile-class widget — use an installed skill for it if available). Legal pages (privacy, terms) and a cookie/consent banner where the jurisdiction requires it — decided at intake, not the day before launch.
