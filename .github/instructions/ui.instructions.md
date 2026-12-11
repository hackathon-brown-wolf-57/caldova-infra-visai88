# Caldova Infra UI strategy

Use this guidance when creating or changing components, pages, and user flows in Caldova Infra.

## Design consistency

Keep the interface professional, calm, and operational: it is used in control rooms and by maintenance engineers in the field. Use the dark slate Caldova theme with Royal blue accents for primary actions and important state. Prefer reusable components over one-off page markup.

## Reusability

Put shared UI in `src/components/`. Asset cards, tags, empty states, headers, and form controls should accept data through props and avoid fetching data themselves.

## Accessibility

Use native HTML first: links for navigation, buttons for actions, labels for inputs, and headings that describe page structure. Ensure focus states are visible and validation messages are connected to the relevant fields.

## Testability

Add stable `data-testid` attributes to repeated or workflow-critical elements. Good examples include `asset-card`, `asset-detail-title`, `fault-form`, `fault-submit`, `asset-search`, `asset-sort`, `type-filter`, `status-filter`, and `pagination-next`.

## Asset examples

Asset cards should communicate name, asset type, status, vital designation, summary, and last inspection date without requiring hover. Location is already shown on asset detail pages; adding it to cards is the workshop warm-up exercise. Fault-report forms should be simple and clear about which fields are required (name, email, category, and description) versus optional.
