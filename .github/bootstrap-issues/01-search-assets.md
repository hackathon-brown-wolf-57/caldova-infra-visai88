# Search assets by name

Control-room operators need to find an asset fast when a call comes in, and the network keeps growing. Add a search box that filters asset cards by name without a page reload.

## Acceptance criteria

- [ ] The home page includes a labeled search input that filters assets by name, case-insensitively.
- [ ] Clearing the search restores the full asset list.
- [ ] A helpful empty state appears when no assets match.
- [ ] Search controls and results are accessible and include stable `data-testid` attributes (for example `asset-search`).
- [ ] Unit tests cover the search helper.
- [ ] Playwright tests cover searching and the empty state.
