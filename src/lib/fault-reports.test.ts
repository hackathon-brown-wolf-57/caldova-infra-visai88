import { describe, it, expect } from 'vitest';
import { faultReportSchema } from './fault-reports';

describe('faultReportSchema', () => {
    const base = {
        assetId: 'noordhaven-tunnel',
        reporterName: 'Alex de Vries',
        reporterEmail: 'alex@example.com',
        category: 'Lighting',
        description: 'Two lights are out near emergency niche 14 in the north tube.',
    };

    it('accepts a valid payload with the required fields', () => {
        expect(faultReportSchema.safeParse(base).success).toBe(true);
    });

    it('accepts an optional reference', () => {
        const result = faultReportSchema.safeParse({ ...base, reference: 'Niche 14, north tube' });
        expect(result.success).toBe(true);
    });

    it('rejects a missing or empty assetId', () => {
        const { assetId: _assetId, ...withoutAsset } = base;
        expect(faultReportSchema.safeParse(withoutAsset).success).toBe(false);
        expect(faultReportSchema.safeParse({ ...base, assetId: '' }).success).toBe(false);
    });

    it('rejects a blank reporter name', () => {
        expect(faultReportSchema.safeParse({ ...base, reporterName: '   ' }).success).toBe(false);
    });

    it('rejects an invalid email address', () => {
        expect(faultReportSchema.safeParse({ ...base, reporterEmail: 'not-an-email' }).success).toBe(false);
    });

    it('rejects an unknown category', () => {
        expect(faultReportSchema.safeParse({ ...base, category: 'Graffiti' }).success).toBe(false);
    });

    it('rejects a missing or overly long description', () => {
        expect(faultReportSchema.safeParse({ ...base, description: '' }).success).toBe(false);
        expect(faultReportSchema.safeParse({ ...base, description: 'x'.repeat(2001) }).success).toBe(false);
    });
});
