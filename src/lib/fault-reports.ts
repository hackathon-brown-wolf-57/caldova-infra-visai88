/**
 * Validation and persistence for fault reports.
 *
 * The Zod schema is exported on its own so it can be unit tested as pure logic,
 * and reused by the `/api/report-fault` endpoint. Reports are not
 * authenticated; the reporter supplies their name and email on the form.
 */
import { z } from 'zod';
import type { Database } from './db';
import { faultReports } from '../../db/schema';
import { FAULT_CATEGORIES } from '../types/fault-report';

export const faultReportSchema = z.object({
    assetId: z.string().min(1, 'An asset is required.'),
    reporterName: z.string().trim().min(1, 'Your name is required.').max(200),
    reporterEmail: z.email('Enter a valid email address.').max(320),
    category: z.enum(FAULT_CATEGORIES, 'Choose a fault category.'),
    description: z.string().trim().min(1, 'Describe what you observed.').max(2000),
    reference: z.string().max(500).optional(),
});

export type FaultReportInput = z.infer<typeof faultReportSchema>;

/**
 * Validate and insert a fault report. Returns the new row id.
 * Throws a ZodError when the input is invalid.
 *
 * @param db - The Drizzle database client.
 * @param input - Raw fault-report payload to validate and persist.
 */
export async function createFaultReport(db: Database, input: unknown): Promise<number> {
    const data = faultReportSchema.parse(input);
    const [row] = await db
        .insert(faultReports)
        .values({
            assetId: data.assetId,
            reporterName: data.reporterName,
            reporterEmail: data.reporterEmail.trim(),
            category: data.category,
            description: data.description,
            reference: data.reference?.trim() ? data.reference.trim() : null,
        })
        .returning({ id: faultReports.id });
    return row.id;
}
