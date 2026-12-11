# Sort assets

Maintenance planners and operators look at the network differently. Let them change the order of the asset list while keeping the default "most recently inspected first" view.

## Acceptance criteria

- [ ] The asset list can sort by name A–Z and Z–A.
- [ ] The asset list can sort by last inspection, newest and oldest first.
- [ ] The asset list can sort by availability, lowest first, so problem assets surface quickly.
- [ ] The sort control has a clear accessible label and a stable `data-testid` (for example `asset-sort`).
- [ ] The selected sort order is reflected in the rendered asset cards.
- [ ] Unit tests cover every sort mode.
- [ ] Playwright tests verify at least one name sort and one inspection-date sort.
