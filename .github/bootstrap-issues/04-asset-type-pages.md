# Add asset-type pages

Operators are often responsible for one kind of object, such as all locks or all tunnels. Add a prerendered page for each asset type that lists the assets of that type, reusing the existing asset card.

## Acceptance criteria

- [ ] A dynamic route uses `getStaticPaths()` and `prerender = true` to create one page per asset type, with readable URL slugs such as `/types/pumping-station`.
- [ ] Each type page lists only assets of that type and reuses `AssetCard`.
- [ ] The type tag on asset cards and detail pages links to the matching type page.
- [ ] Pure helpers in `src/lib/` convert a type to its slug and return the assets for a type from an `Asset[]` array.
- [ ] Unit tests cover both helpers.
- [ ] Playwright tests follow a type link and verify the type page.
