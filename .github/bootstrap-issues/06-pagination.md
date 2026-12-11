# Paginate assets
<!-- labels: workshop:pagination -->

A real network has hundreds of objects. Long asset lists are easier to scan in manageable pages. Add pagination to the asset list while keeping navigation accessible.

## Acceptance criteria

- [ ] The asset list renders a configurable number of assets per page.
- [ ] Pagination helpers in `src/lib/` operate on plain `Asset[]` data.
- [ ] Previous and next controls have accessible names, disabled states, and stable `data-testid` attributes (for example `pagination-next`).
- [ ] Pagination works with empty and single-page lists.
- [ ] Unit tests cover pagination helpers and edge cases.
- [ ] Playwright tests cover moving between pages.
