import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ASSET_STATUSES, ASSET_TYPES } from './types/asset';

// Monitored assets are Markdown files with frontmatter, loaded from
// `src/content/assets/`. The entry `id` (derived from the filename) is the
// stable slug used in URLs and as the logical `assetId` on fault reports.
const assets = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/assets' }),
    schema: z.object({
        name: z.string(),
        type: z.enum(ASSET_TYPES),
        // "City, Province", shown on the detail page.
        location: z.string(),
        status: z.enum(ASSET_STATUSES),
        // Vital infrastructure gets stricter change and test procedures.
        vital: z.boolean().default(false),
        // Availability over the last 12 months, as a percentage.
        availability: z.number().min(0).max(100),
        commissioned: z.number().int(),
        lastInspection: z.string(),
        summary: z.string(),
    }),
});

export const collections = { assets };
