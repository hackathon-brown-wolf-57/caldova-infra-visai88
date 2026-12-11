---
description: 'Drizzle and libSQL conventions for the fault_reports table'
applyTo: 'db/**/*.ts,src/lib/*.ts'
---

# Drizzle conventions for Caldova Infra

The database stores anonymous fault reports only. Monitored assets are content collection files and must not be modeled as database tables.

## Schema boundaries

- `db/schema.ts` defines the single `fault_reports` table.
- `assetId` is a text logical reference to an `assets` content entry id; validate it before insert rather than adding a foreign key.
- `reporterName`, `reporterEmail`, `category`, and `description` are required (no auth/login).
- `category` is limited to the values in `src/types/fault-report.ts`.
- `reference` is a nullable optional field describing where exactly the fault is.
- `reportedAt` records when the fault report was created.

## Database files

- `db/migrate.ts` applies generated migrations.
- `db/migrations/` contains generated Drizzle migrations and metadata; commit generated migrations with schema changes.
- `db/test-helpers.ts` exposes `createTestDatabase()` for migrated in-memory libSQL tests.
- `src/lib/db.ts` creates runtime database clients with `createDatabase(url)` and `getDatabase()`.
- `src/lib/fault-reports.ts` owns the standalone Zod `faultReportSchema` and injectable `createFaultReport(db, input)` insert helper.

## Migration workflow

1. Edit `db/schema.ts`.
2. Run `npm run db:generate`.
3. Run `npm run db:setup` to apply migrations only.
4. Commit the schema and generated migration files together.

There is no seed step. Do not add sample-data transforms, generated asset data, or asset database rows.

## Testing

Unit and integration tests should inject a database from `createTestDatabase()` into `createFaultReport()`. Never start Astro just to test the database helper.

## Type checking

The data layer is checked by `npm run typecheck`, which runs `astro check`. There is no separate typecheck command.
