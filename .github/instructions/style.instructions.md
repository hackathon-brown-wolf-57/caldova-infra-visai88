---
description: 'Styling conventions for Caldova Infra'
applyTo: '**/*.{astro,css}'
---

# Styling conventions

Caldova Infra uses Tailwind CSS v4 through `@tailwindcss/vite`. Global styles live in `src/styles/global.css` with `@import "tailwindcss";`; do not add a Tailwind config file unless the project explicitly needs one.

## Theme

Use a dark slate interface with Caldova brand accents: Navy `#16234B`, Royal `#2E6CFC`, and Ice `#F4F7FC`. Prefer slate surfaces, clear borders, and the Royal blue accent for calls to action, focus states, badges, and key metrics. Status tags use green (Operational), amber (Degraded), slate (Planned maintenance), and red (Outage) through `statusTagColor()`.

## Patterns

Keep layout primitives simple and responsive. Use semantic sections, cards for assets, consistent spacing, rounded corners, and subtle borders/shadows. Keep component styling close to the component unless a reusable global style is needed.

## Accessibility

Every interactive element needs a visible focus ring. On dark cards, small muted text must meet 4.5:1 contrast; use `text-slate-400` rather than `text-slate-500` on `bg-slate-800` cards. Do not communicate asset status, vital designation, or validation errors by colour alone; always include text.

## Responsive behavior

Design mobile-first. Asset cards, filters, and fault-report fields should stack cleanly on small screens and expand into columns only when there is enough space. Control-room wall screens are wide: check that layouts stay readable there too.
