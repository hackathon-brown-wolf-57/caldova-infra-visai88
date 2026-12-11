# Show availability and asset age on detail pages

Asset frontmatter already includes `availability` and `commissioned`, but the detail page doesn't show them. Asset managers use these numbers to prioritise renovation, so surface them clearly.

## Acceptance criteria

- [ ] The asset detail page shows availability over the last 12 months as a percentage with one decimal place.
- [ ] The detail page shows the asset's age in years, calculated from `commissioned` by a pure helper in `src/lib/` that takes the current year as a parameter.
- [ ] Availability below 99% is flagged with text as well as colour, never colour alone.
- [ ] Styling matches the dark slate theme and meets WCAG 2.1 AA contrast.
- [ ] Metadata elements include stable `data-testid` attributes.
- [ ] Unit tests cover the age helper, including the commissioning year itself.
- [ ] Playwright verifies the metadata renders on an asset detail page.
