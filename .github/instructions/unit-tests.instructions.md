---
description: 'Vitest unit testing conventions for Caldova Infra'
applyTo: '**/*.test.ts'
---

# Unit testing conventions

Use Vitest for fast tests around pure logic and the small fault-reports data layer. Unit tests should not start Astro or Playwright.

## High-value test layers

1. Test pure asset helpers directly with `Asset[]` fixtures. Cover sorting, date formatting, status colours, filters, pagination, and derived values such as summaries and asset age.
2. Test the fault-reports layer by validating `faultReportSchema` directly and testing `createFaultReport()` against `createTestDatabase()`.

## Pure helper tests

Build small inline `Asset[]` fixtures that describe the behavior under test. Do not load content collection files from helper tests unless the test is specifically about page integration. Assert stable ordering and edge cases such as empty arrays, duplicate asset types, unknown filters, and invalid dates. Pass "today" into date-dependent helpers so tests stay deterministic.

## Fault-report tests

Test `faultReportSchema` without a database for validation failures and normalized input. Test `createFaultReport(db, input)` with an injected migrated in-memory libSQL database from `db/test-helpers.ts`.

## Boundaries

Do not start Astro, hit `/api/report-fault`, or run the built Node server from unit tests. Those behaviors belong in Playwright specs.
