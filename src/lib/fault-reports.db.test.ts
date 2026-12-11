import { describe, it, expect, beforeEach } from 'vitest';
import { createTestDatabase } from '../../db/test-helpers';
import { faultReports } from '../../db/schema';
import { createFaultReport } from './fault-reports';
import type { Database } from './db';

describe('createFaultReport (integration)', () => {
    let db: Database;

    beforeEach(async () => {
        db = await createTestDatabase();
    });

    it('persists a fault report row and returns its id', async () => {
        const id = await createFaultReport(db, {
            assetId: 'lekdijk-lock',
            reporterName: '  Sam Jansen ',
            reporterEmail: 'sam@example.com',
            category: 'Barriers and gates',
            description: 'The upper gate stopped halfway while opening.',
            reference: 'Upper gate, east side',
        });
        expect(id).toBeGreaterThan(0);

        const rows = await db.select().from(faultReports);
        expect(rows).toHaveLength(1);
        expect(rows[0].assetId).toBe('lekdijk-lock');
        expect(rows[0].reporterName).toBe('Sam Jansen');
        expect(rows[0].reporterEmail).toBe('sam@example.com');
        expect(rows[0].category).toBe('Barriers and gates');
        expect(rows[0].reference).toBe('Upper gate, east side');
        expect(rows[0].reportedAt).toBeTruthy();
    });

    it('stores null for a blank reference', async () => {
        await createFaultReport(db, {
            assetId: 'oostmeer-pumping-station',
            reporterName: 'Noor Bakker',
            reporterEmail: 'noor@example.com',
            category: 'Pumps',
            description: 'Loud grinding noise from the pump hall.',
            reference: '   ',
        });
        const rows = await db.select().from(faultReports);
        expect(rows[0].reference).toBeNull();
    });

    it('throws when the payload is invalid', async () => {
        await expect(createFaultReport(db, { assetId: '' })).rejects.toThrow();
    });
});
