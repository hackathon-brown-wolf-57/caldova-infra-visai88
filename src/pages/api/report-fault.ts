import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getDatabase } from '../../lib/db';
import { faultReportSchema, createFaultReport } from '../../lib/fault-reports';

// This is the only on-demand (server-rendered) route in the project. It needs
// the Node adapter to run because it reads the request body and writes to the
// database; every other route stays prerendered.
export const prerender = false;

export const POST: APIRoute = async ({ request, redirect }) => {
    const form = await request.formData();

    const parsed = faultReportSchema.safeParse({
        assetId: form.get('assetId')?.toString() ?? '',
        reporterName: form.get('reporterName')?.toString() ?? '',
        reporterEmail: form.get('reporterEmail')?.toString() ?? '',
        category: form.get('category')?.toString() ?? '',
        description: form.get('description')?.toString() ?? '',
        reference: form.get('reference')?.toString() || undefined,
    });

    if (!parsed.success) {
        return redirect('/?error=invalid', 303);
    }

    // Validate the logical reference: the assetId must match a real asset.
    const assets = await getCollection('assets');
    const assetExists = assets.some((asset) => asset.id === parsed.data.assetId);
    if (!assetExists) {
        return redirect('/?error=unknown-asset', 303);
    }

    await createFaultReport(getDatabase(), parsed.data);

    return redirect('/thanks', 303);
};
