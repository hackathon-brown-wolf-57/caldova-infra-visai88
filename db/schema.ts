/**
 * Database schema for Caldova Infra.
 *
 * Monitored assets live in an Astro content collection (Markdown +
 * frontmatter), NOT in the database. The only relational data is the
 * `fault_reports` table, written when someone submits the fault-report form on
 * an asset page. There is no authentication; the reporter simply supplies
 * their name and email on the form.
 */
import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';
import { FAULT_CATEGORIES } from '../src/types/fault-report';

export const faultReports = sqliteTable('fault_reports', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    // Logical reference to an asset content-collection entry id (its file
    // slug). This is validated against the collection at insert time; it is
    // not an enforced foreign key because assets are files, not table rows.
    assetId: text('asset_id').notNull(),
    // Reporter contact details. Collected on the form (no auth/login).
    reporterName: text('reporter_name').notNull(),
    reporterEmail: text('reporter_email').notNull(),
    category: text('category', { enum: FAULT_CATEGORIES }).notNull(),
    description: text('description').notNull(),
    // Optional free-form pointer, e.g. "emergency niche 14, north tube".
    reference: text('reference'),
    reportedAt: text('reported_at')
        .notNull()
        .$defaultFn(() => new Date().toISOString()),
});

export type FaultReportRow = typeof faultReports.$inferSelect;
