# Component decision matrix

The option set for intake section 6. Each entry: the options to offer, the default to recommend, and what the choice implies. Record every decision in the design-system doc. Use AskUserQuestion `preview` mockups for the layout group.

Written web-first; the same decisions exist in every UI stack (a Filament panel, a Flutter app) — map the option names to the stack's equivalents rather than skipping the decision. If a CRUD framework was chosen (crud.md), most groups collapse into that framework's theme configuration: decide the theme, skip the per-component questions it already answers.

## Mobile navigation group (mobile apps — replaces the web layout group)

- **Primary navigation**: bottom tab bar (default, ≤5 top-level sections) · drawer (many sections) · tabs + drawer hybrid
- **Screen flow**: stack navigation per tab; modal sheets for create/edit flows
- **Header**: per-screen app bar — title, back, contextual actions; global search and avatar live in a tab or drawer, not the bar
- Platform look: follow-platform (Material/Cupertino adaptive — default) vs one custom brand look on both

## Layout group (web)

**Dashboard layout**
- Sidebar + header (default — fits module-heavy apps)
- Header-only top nav (few modules, marketing-adjacent)
- Double sidebar (icon rail + panel — many modules with sub-nav)

**Sidebar**
- Collapsible to icon rail (default), fully hideable, or fixed
- Contents: module nav, grouped sections?, footer (user card / settings / logout), tenant/org switcher at top if multi-tenant
- Mobile: off-canvas drawer (default)

**Header**
- Contents to pick from: breadcrumbs, global search (⌘K palette?), notifications bell, theme toggle, profile avatar + dropdown (profile / settings / logout), tenant switcher (if not in sidebar), page-level actions
- Default: breadcrumbs + search + notifications + theme toggle + avatar dropdown

**Auth pages**
- Centered card (default) · split-screen with brand panel · full-page minimal
- Which pages: login, signup, forgot/reset password, email verify, invite-accept (multi-tenant), 2FA challenge — enumerate from the auth decisions, don't assume

## Data display group

**Cards / stat tiles**
- Style: flat with border (default) · elevated shadow · glass
- Stat tile contents: value + label + delta badge + optional sparkline
- Consistent radius + padding from tokens; one card component, variants via props

**Tables / datatables**
- Simple table (static lists) vs full datatable (default for module lists): sorting, column filters, global search, pagination (server-side for >1k rows), row selection + bulk actions, column visibility, row actions menu (kebab), expandable rows?
- Density toggle? Sticky header? CSV export?
- One `DataTable` wrapper in the shared layer; modules pass columns + data source only

**Charts / graphs**
- Which types the modules actually need (line, bar, area, donut, sparkline — pick from module list, don't build a gallery)
- Consistent palette from tokens, shared tooltip/legend/axis styling in one chart-theme file
- Load the dataviz skill (if available) before making chart choices

**Lists**
- Simple stacked list · list with avatars/meta · activity feed / timeline — pick per module need

## Actions & feedback group

**Buttons**: variants (primary / secondary / outline / ghost / destructive / link), sizes, icon-button, loading state built into the base button. One component.

**Modals & dialogs**
- Centered dialog (default for forms) vs side sheet/drawer (default for detail views + wide forms) — pick a rule, not per-case whim
- Confirmation pattern: confirm dialog for destructive actions (default) · type-to-confirm for irreversible (delete tenant) · undo-toast for cheap reversibles

**Forms**
- Validation display: inline under field (default), on blur or on submit
- Layout: single column (default), labeled sections for long forms
- One form field wrapper (label + input + error + hint) — no ad-hoc form markup

**Notifications / toasts / alerts**
- Toast library per stack (see stacks.md); position (bottom-right default), success/error/info/promise-loading variants
- Inline alerts: info / warning / danger banners — where used (form errors, page-level notices)
- Notification center (bell + panel with read state)? Only if a module produces notifications — needs a DB table, don't add speculatively

## States group

- **Empty states**: illustration or icon + one-line explanation + primary CTA. One `EmptyState` component.
- **Loading**: skeletons matching layout (default for pages/tables) vs spinners (buttons, inline). Skeleton variants live beside the components they mirror.
- **Errors**: page-level error boundary with retry, inline field errors, toast for action failures. Decide which layer handles which.

## The DRY contract

Whatever is chosen: each of the above is **one shared component with variants**, living in the stack's shared layer (`components/ui` in React, a Blade/Livewire component directory, a Flutter widgets package, a Filament theme), consumed by every module. A module defining its own button, card, table shell, or toast style is a review-blocking violation — this sentence goes into coding-standards.md verbatim.
