# Add a network status summary

The shift lead's first question is "how is the network doing?". Add a summary panel to the top of the home page that answers it at a glance.

## Acceptance criteria

- [ ] The home page shows the total number of monitored assets and the count per status (Operational, Degraded, Planned maintenance, Outage).
- [ ] The summary calls out how many **vital** assets are not Operational.
- [ ] The summary shows the average availability across all assets, to one decimal place.
- [ ] Status is communicated with text, not colour alone.
- [ ] Summary values come from a pure helper over `Asset[]`, and the empty network is handled gracefully.
- [ ] Unit tests cover normal and empty summaries.
- [ ] Playwright tests verify the summary renders with the expected totals.
