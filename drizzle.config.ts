import { defineConfig } from 'drizzle-kit';

// The only relational data in this project is the anonymous `fault_reports`
// table. Assets are Markdown files in a content collection, not database rows.
const url = process.env.DATABASE_URL ?? 'file:./.data/infra.db';

export default defineConfig({
    dialect: 'sqlite',
    driver: 'durable-sqlite',
    schema: './db/schema.ts',
    out: './db/migrations',
    dbCredentials: { url },
});
