---
description: 'Astro page and component conventions for Caldova Infra'
applyTo: '**/*.astro'
---

# Astro conventions for Caldova Infra

Caldova Infra is mostly prerendered Astro 7. Keep pages static unless a route truly needs server execution.

## Rendering model

- `astro.config.mjs` sets `output: 'static'` with `@astrojs/node` only for the on-demand fault-report endpoint.
- `.astro` pages should be prerendered by default.
- The only server route is `src/pages/api/report-fault.ts`, which exports `prerender = false`.
- Dynamic asset pages under `src/pages/assets/[slug].astro` should explicitly use `export const prerender = true` and `getStaticPaths()`.

## Assets content collection

Read assets with `getCollection('assets')`. Map entries into the plain `Asset` shape before passing them to helpers or components:

```ts
const assets = entries.map((entry) => ({ slug: entry.id, ...entry.data }));
```

When a page needs the Markdown body, render the selected entry:

```ts
const { Content } = await render(entry);
```

Use asset, asset type, and status terminology throughout, and do not add database-backed asset rows.

## Dynamic asset pages

`src/pages/assets/[slug].astro` should enumerate collection entry ids in `getStaticPaths()` and pass the selected entry through `props`. Prefer collection entry ids for URLs because they are stable slugs derived from filenames.

## Components and props

Keep reusable UI in `src/components/`. Define and document `Props` when a component accepts structured data, and avoid page-specific data fetching inside presentational components. Components such as `AssetCard` should accept mapped `Asset` objects rather than raw collection entries.

## 404 page

Keep `src/pages/404.astro` branded for Caldova Infra. It should help visitors return to the asset list and match the dark slate theme.

## Testability

Add `data-testid` to workflow-critical interactive elements and repeated cards, such as `asset-card`, `asset-search`, `asset-sort`, `type-filter`, `status-filter`, and `fault-submit`. Prefer accessible names that align with visible labels.

## Type checking

Use `npm run typecheck` for `.astro` type checking. It runs `astro check`; there are no extra typecheck variants or sync workarounds in this app.
