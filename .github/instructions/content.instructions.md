---
description: 'Content collection and pure helper conventions for Caldova Infra'
applyTo: 'src/content.config.ts,src/lib/*.ts,src/types/*.ts'
---

# Content collection data-layer conventions

Monitored assets are content, not relational data. Keep asset data in Astro Content Collection Markdown files and keep reusable business logic in pure helpers.

## Assets collection

The `assets` collection is defined in `src/content.config.ts` using `import { z } from 'astro/zod'` and a glob loader over `src/content/assets/*.md`. Each Markdown file owns frontmatter for `name`, `type`, `location`, `status`, `vital`, `availability`, `commissioned`, `lastInspection`, and `summary`. The entry `id` is the filename slug and should be used as the stable asset id.

The allowed asset types and statuses are `as const` arrays in `src/types/asset.ts`, reused by the collection schema with `z.enum()`. Add or change a value there, not in several places.

> [!IMPORTANT]
> Do not put assets in the database. Do not add seed scripts or relational asset tables.

## Pure helpers

Helpers in `src/lib/assets.ts` should operate on plain `Asset[]` arrays, not on `getCollection()` results. Pages call `getCollection('assets')`, map each entry to `{ slug: entry.id, ...entry.data }`, then pass those arrays to helpers.

Keep helper parameters and return values explicit. Helpers such as `sortByLastInspection`, `formatInspectionDate`, `statusTagColor`, filters, pagination, and derived values should be deterministic and easy to unit-test without the Astro runtime. Helpers that depend on "today" should take the date as a parameter.

## Types

Use `src/types/asset.ts` as the shared plain TypeScript model for asset helpers and components. Avoid importing Astro content collection types into lower-level helpers unless a page-level adapter needs them.

## Fault reports contrast

Fault reports are the only database-backed feature. Validation and inserts belong in `src/lib/fault-reports.ts`, and schema/migrations belong under `db/`. See `drizzle.instructions.md` for database guidance.
