# Filter assets by type and status
<!-- labels: workshop:filtering -->

During an incident, operators need to narrow the asset list to, for example, every degraded tunnel or every lock in planned maintenance. Agree on the selection and combination behaviour during planning, then build filters that work on their own and together.

## Acceptance criteria

- [ ] The home page includes accessible asset-type and status filters, using values from the existing asset data.
- [ ] Filtering uses helpers in `src/lib/` that operate on `Asset[]` arrays.
- [ ] Operators can filter by type, by status, or by both, following the behaviour agreed during planning.
- [ ] Operators can reset the filters to restore the full asset list.
- [ ] Empty states are clear when no assets match.
- [ ] Controls include stable `data-testid` attributes (for example `type-filter` and `status-filter`).
- [ ] Unit tests cover each filter, combined filtering, resets, and empty results.
- [ ] Playwright tests verify type and status filtering, combinations, resets, and empty results.
