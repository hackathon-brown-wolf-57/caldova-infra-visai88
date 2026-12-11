# Add a high-contrast control-room mode
<!-- labels: workshop:accessibility -->

Control rooms run 24/7, often with large wall screens viewed from a distance and dimmed lighting at night. Some operators find the default dark slate theme hard to read. Add a high-contrast mode that users can switch on and off, and remember their choice.

## Acceptance criteria

- [ ] A visible, keyboard-accessible control switches high-contrast mode on and off.
- [ ] High-contrast mode meets WCAG 2.1 AA contrast ratios for text and interactive elements, including the status tags.
- [ ] The user's preference persists across page reloads and navigation.
- [ ] The toggle has a clear accessible name and stable `data-testid` attributes.
- [ ] Playwright tests verify the toggle switches modes and that the preference persists.
