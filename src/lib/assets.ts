/**
 * Pure, side-effect-free helpers for working with monitored assets.
 *
 * These operate on plain `Asset[]` arrays (already loaded from the content
 * collection by the calling page) so they can be unit tested without the Astro
 * content runtime or a database.
 */
import type { Asset, AssetStatus } from '../types/asset';

/** Tag colour used to render an asset status. */
export type StatusColor = 'green' | 'amber' | 'slate' | 'red';

/** Return assets sorted by last inspection date, newest first (does not mutate input). */
export function sortByLastInspection(assets: Asset[]): Asset[] {
    return [...assets].sort(
        (a, b) => new Date(b.lastInspection).getTime() - new Date(a.lastInspection).getTime(),
    );
}

/**
 * Format an ISO-8601 date as a human-readable inspection date,
 * e.g. "5 January 2027". Falls back to the raw value if unparseable.
 */
export function formatInspectionDate(iso: string): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) {
        return iso;
    }
    return date.toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
    });
}

/**
 * Map an asset status to a tag colour. The status text is always shown next to
 * the colour, so colour is never the only signal.
 */
export function statusTagColor(status: AssetStatus): StatusColor {
    switch (status) {
        case 'Operational':
            return 'green';
        case 'Degraded':
            return 'amber';
        case 'Planned maintenance':
            return 'slate';
        case 'Outage':
            return 'red';
    }
}
