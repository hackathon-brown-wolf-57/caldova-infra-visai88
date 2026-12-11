/**
 * Shared definitions for fault reports submitted from asset detail pages.
 *
 * The category list is reused by the database schema, the Zod validation
 * schema, and the form, so it only needs to change in one place.
 */

/** Fault categories a reporter can choose from. */
export const FAULT_CATEGORIES = [
    'Lighting',
    'Ventilation',
    'Pumps',
    'Barriers and gates',
    'Communications',
    'Power supply',
    'Other',
] as const;

export type FaultCategory = (typeof FAULT_CATEGORIES)[number];
