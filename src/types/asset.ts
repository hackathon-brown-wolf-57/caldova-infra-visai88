/**
 * Centralized type definitions for monitored-asset data.
 *
 * `Asset` is the plain shape mapped from an `assets` content-collection entry
 * and consumed by pages, components, and the pure helpers in
 * `src/lib/assets.ts`. The `as const` arrays are the single source of truth for
 * the allowed values and are reused by the content-collection schema.
 */

/** Kinds of infrastructure asset the operator monitors. */
export const ASSET_TYPES = [
    'Tunnel',
    'Bridge',
    'Lock',
    'Pumping station',
    'Storm-surge barrier',
] as const;

/** Operational status reported by the control room. */
export const ASSET_STATUSES = [
    'Operational',
    'Degraded',
    'Planned maintenance',
    'Outage',
] as const;

export type AssetType = (typeof ASSET_TYPES)[number];
export type AssetStatus = (typeof ASSET_STATUSES)[number];

/** A single monitored asset, mapped from a content-collection entry. */
export interface Asset {
    /** Stable slug (content-collection entry id), used in URLs and as assetId. */
    slug: string;
    name: string;
    type: AssetType;
    /** "City, Province", e.g. "Rotterdam, Zuid-Holland". */
    location: string;
    status: AssetStatus;
    /** True when the asset is designated vital infrastructure. */
    vital: boolean;
    /** Availability over the last 12 months, as a percentage from 0 to 100. */
    availability: number;
    /** Year the asset was commissioned. */
    commissioned: number;
    /** ISO-8601 date of the most recent inspection. */
    lastInspection: string;
    summary: string;
}
