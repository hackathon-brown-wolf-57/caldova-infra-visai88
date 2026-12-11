import { describe, it, expect } from 'vitest';
import { sortByLastInspection, formatInspectionDate, statusTagColor } from './assets';
import type { Asset } from '../types/asset';

function makeAsset(slug: string, lastInspection: string): Asset {
    return {
        slug,
        name: `Asset ${slug}`,
        type: 'Bridge',
        location: 'Utrecht, Utrecht',
        status: 'Operational',
        vital: false,
        availability: 99.5,
        commissioned: 1990,
        lastInspection,
        summary: 'A monitored asset.',
    };
}

describe('sortByLastInspection', () => {
    it('orders assets by last inspection date, newest first', () => {
        const assets = [
            makeAsset('a', '2026-10-01'),
            makeAsset('b', '2026-12-09'),
            makeAsset('c', '2026-11-15'),
        ];
        expect(sortByLastInspection(assets).map((a) => a.slug)).toEqual(['b', 'c', 'a']);
    });

    it('does not mutate the input array', () => {
        const assets = [makeAsset('a', '2026-10-01'), makeAsset('b', '2026-12-09')];
        const original = assets.map((a) => a.slug);
        sortByLastInspection(assets);
        expect(assets.map((a) => a.slug)).toEqual(original);
    });
});

describe('formatInspectionDate', () => {
    it('formats an ISO date as a readable British English string', () => {
        expect(formatInspectionDate('2027-01-05')).toBe('5 January 2027');
    });

    it('returns the raw value when the date is unparseable', () => {
        expect(formatInspectionDate('not-a-date')).toBe('not-a-date');
    });
});

describe('statusTagColor', () => {
    it.each([
        ['Operational', 'green'],
        ['Degraded', 'amber'],
        ['Planned maintenance', 'slate'],
        ['Outage', 'red'],
    ] as const)('renders %s as %s', (status, color) => {
        expect(statusTagColor(status)).toBe(color);
    });
});
