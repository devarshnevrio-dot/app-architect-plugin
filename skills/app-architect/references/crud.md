# CRUD resources

For apps that are mostly forms-over-data. Two decisions: whether a CRUD framework does the UI, and how each entity is defined once so everything derives from it.

## Decision 1 — framework or bespoke

Offer this before any bespoke UI work; for internal tools the framework answer is usually right and cuts the build by half or more:

| Stack | CRUD framework | When bespoke instead |
|---|---|---|
| Laravel | Filament resources | customer-facing, brand-heavy UI |
| Django | Django admin (+ django-unfold skin) | non-staff end users need the CRUD screens |
| Node | AdminJS | same |
| React/Next.js | Refine (headless — pairs with shadcn/ui, keeps custom design) or react-admin | very few entities (just build them) |
| FastAPI | SQLAdmin / Starlette-Admin | same as Django |
| Flutter/RN | no mature equivalent — bespoke screens over the API | always bespoke; keep them thin over the resource definition |

A framework choice collapses most of components.md section 6 into the framework's theming options. Hybrid is normal: framework for internal/admin screens, bespoke for the customer-facing surface.

## Decision 2 — the resource definition

Whether framework or bespoke, each entity gets **one definition** in `docs/architecture.md` that every artifact derives from:

```
Resource: Invoice
fields: number (string, unique, required) · amount (money, >0) · status (enum: draft|sent|paid) ·
        customer (belongsTo Customer, required) · due_date (date) · notes (text, optional)
list: columns number, customer, amount, status, due_date · filters status, customer, date-range ·
      sort due_date desc · search number, customer.name
access: admin CRUD · member read+create · viewer read     (rows in the permission matrix)
tenancy: tenant-owned
hooks: on status→paid, fire payment-received notification
```

Derived from it, per stack:
- **migration/model** — fields, relations, tenancy column
- **validation** — one schema, both sides (zod in TS stacks; FormRequest in Laravel; serializer/Form in Django; Pydantic in FastAPI)
- **API endpoints** or framework resource registration
- **list table** — columns/filters/sort/search config into the shared DataTable or the framework's table
- **forms** — create/edit from fields + validation
- **permissions** — the access line becomes matrix rows and enforcement checks

The DRY rule: a field's type, label, or validation is stated **once**. If adding a field to an entity touches more than the resource definition plus one file per layer, the pattern is wrong — fix the pattern in Phase B, not the module.

## Build order

Phase B implements the pattern with **one exemplar entity** end to end (definition → migration → validation → API → table → form → permissions) and it gets reviewed before Phase C. Every Phase C module builder is briefed to copy the exemplar's shape exactly — the exemplar, not prose, is the spec for "how CRUD is done here".
