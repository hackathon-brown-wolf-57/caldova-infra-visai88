# Caldova Infra

The asset-monitoring portal for **Caldova Infra**, a fictional operator of vital infrastructure in the Netherlands. Operators and field engineers browse the tunnels, bridges, locks, pumping stations, and storm-surge barrier the company monitors, check each asset's status and availability, and report a fault with their name and email — no account required.

This is the sample application for the **ICT Group GitHub Copilot workshop**. The [workshop instructions](https://github.com/hackathon-brown-wolf-57/ict-group-copilot-workshop) work in Copilot CLI, VS Code, and the GitHub Copilot app. It's a deliberately small, realistic app: assets are Markdown content, and the only database-backed feature is the fault-report flow. An industrial track adds PLC code in IEC 61131-3 Structured Text with a requirements specification to trace it against.

> [!NOTE]
> Caldova Infra is a fictional company created for demonstration and training purposes. The assets, locations, figures, and fault reports in this app are not real.

> [!WARNING]
> This project is a teaching sample for a GitHub Copilot workshop. It is provided as-is for learning and demonstration purposes and is not intended, hardened, or supported for production use. The Structured Text in `industrial/` is not safety-certified and must never control a real installation.

## Tech stack

- **[Astro](https://astro.build/)** — static output by default, with a single on-demand route for the fault-report endpoint (via the `@astrojs/node` adapter)
- **[Tailwind CSS v4](https://tailwindcss.com/)** — styling, themed with the Caldova brand palette
- **Astro Content Collections** — assets are Markdown + frontmatter in `src/content/assets/` (validated by a Zod schema)
- **[Drizzle ORM](https://orm.drizzle.team/) + libSQL (SQLite)** — the `fault_reports` table only
- **[Vitest](https://vitest.dev/)** — unit tests for pure logic and an integration test for the fault-report insert
- **[Playwright](https://playwright.dev/)** — end-to-end tests (runs against the built Node server)
- **IEC 61131-3 Structured Text** — the lock-gate controller in `industrial/lock-gate/` (plain text, CODESYS / TwinCAT 3 style; not compiled here)

## Getting started

Dependency lockfiles and hosted cloud dependency operations use the [public npm registry](https://registry.npmjs.org/). Hosted GitHub Actions and coding-agent setup explicitly select it.

### GitHub Codespaces

Create a repository from this template, then select **Code > Codespaces > Create codespace on main**. The devcontainer uses Node.js 24 and includes the GitHub CLI, GitHub Copilot CLI, and the GitHub Copilot Chat and GitHub Pull Requests extensions for VS Code. During setup it installs project dependencies and Playwright Chromium, then applies the local database migrations. Wait for setup to finish, run `npm run dev`, and open forwarded port `4321` in your browser.

### Local development

```bash
npm install
npm run dev
```

`predev` runs `db:setup` (applies the `fault_reports` migration) before starting the dev server at <http://localhost:4321>.

## Data model

- **Assets** are files, not database rows: one Markdown file per asset in `src/content/assets/`, with frontmatter (`name`, `type`, `location`, `status`, `vital`, `availability`, `commissioned`, `lastInspection`, `summary`) and a Markdown body. The schema lives in `src/content.config.ts`; the allowed asset types and statuses live in `src/types/asset.ts`.
- **Fault reports** are the only relational data: the `fault_reports` table (`db/schema.ts`) stores each report — a logical `assetId` reference, the reporter's `reporterName` and `reporterEmail`, a `category`, a `description`, and an optional `reference` to where exactly the fault is. There is no authentication; the reporter supplies their details directly on the form.

## Project structure

- `src/content/assets/` — monitored assets (Markdown + frontmatter)
- `src/content.config.ts` — content collection schema
- `src/types/` — the `Asset` model, asset types and statuses, and fault categories
- `src/lib/assets.ts` — pure helpers over `Asset[]` (sorting, formatting, status colours)
- `src/lib/fault-reports.ts` — fault-report validation schema + insert helper
- `src/lib/db.ts` — Drizzle/libSQL client for the `fault_reports` table
- `src/pages/` — `index.astro` (asset list), `assets/[slug].astro` (detail + fault-report form), `api/report-fault.ts` (on-demand endpoint), `thanks.astro`, `about.astro`, `404.astro`
- `src/components/` — reusable `.astro` components
- `db/` — Drizzle schema, migrations, and migrate/test helpers
- `e2e-tests/` — Playwright tests
- `industrial/lock-gate/` — the Lekdijk Lock gate controller (Structured Text) and its requirements

## Scripts

- `npm run dev` — start the dev server (`predev` migrates the database)
- `npm run build` — build the site (`prebuild` migrates the database)
- `npm run start` — run the built Node server (`dist/server/entry.mjs`)
- `npm run test:unit` — Vitest unit + integration tests
- `npm run test:e2e` — Playwright e2e tests (builds + starts the server first)
- `npm run lint` — ESLint
- `npm run typecheck` — `astro check`
- `npm run db:generate` / `db:migrate` / `db:setup` — Drizzle schema/migration tasks

## Using this template

This repository is a GitHub template. When you create a new repository from it, a one-time **Bootstrap issues** workflow (`.github/workflows/bootstrap-issues.yml`) runs automatically on the first push to `main` and opens a set of starter issues describing suggested first features. Each issue is defined by a Markdown file in `.github/bootstrap-issues/` — the first heading becomes the issue title and the remaining content becomes the body — so you can edit, add, or remove files there to control which issues are created.

The workflow only runs on repositories created from the template (the `if: ${{ !github.event.repository.is_template }}` guard skips the template itself), and after creating the issues it removes itself and the `.github/bootstrap-issues/` folder in a cleanup commit so it never runs again.

The starter intentionally leaves location labels off asset cards while retaining location data and detail-page labels for the workshop warm-up. The **Filter assets by type and status** issue (`workshop:filtering`) starts the longer feature exercise. Filtering, the TSDoc instruction addition, the `quality-checks` skill's results formatting, and `.github/agents/qa.agent.md` are left for learners to implement.

The **Trace lock-gate requirements to code and tests** issue (`workshop:industrial`) is the industrial exercise: learners use Copilot to explain the Structured Text in `industrial/lock-gate/`, trace it against `REQUIREMENTS.md`, write a FAT test specification, and fix what they find. Copilot instructions for Structured Text are left for learners to write.

The only bundled skill is `.github/skills/quality-checks/SKILL.md`. The starter includes no custom agents or MCP server configuration: learners configure Playwright MCP in their Copilot surface (Copilot CLI, VS Code, or the GitHub Copilot app) and create the QA agent during the workshop. GitHub MCP is built into Copilot CLI and the GitHub Copilot app and needs no repository server configuration.

The default devcontainer (`.devcontainer/devcontainer.json`) is used by **Create codespace on main**. The optional `.devcontainer/copilot-app-host/devcontainer.json` adds the Copilot host daemon so the GitHub Copilot app can run sessions inside a codespace (preview); choose it with **New with options**.

The `quality-checks` skill runs lint, type checking, and unit tests only, even for a general request to run tests and linters. Playwright E2E tests remain available separately and run in CI; browser observation with Playwright MCP is a later workshop exercise.

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for how to set up your environment, run the checks, and submit a pull request. This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md).

## Support

Need help? See [SUPPORT.md](SUPPORT.md) for how to file issues and get assistance.

## Security

To report a security vulnerability, please follow the process in [SECURITY.md](SECURITY.md) — do not open a public issue.

## License

Licensed under the [MIT License](LICENSE). Adapted for the ICT Group Dev AI Day from [github-samples/caldova-careers](https://github.com/github-samples/caldova-careers).
