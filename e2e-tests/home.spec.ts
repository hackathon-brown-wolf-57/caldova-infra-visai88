import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Derive the expected asset count from the asset content collection so this
// assertion stays correct as assets are added or removed.
const assetsDir = fileURLToPath(new URL('../src/content/assets', import.meta.url));
const expectedAssetCount = readdirSync(assetsDir).filter((f) => f.endsWith('.md')).length;

test.describe('Monitored assets listing', () => {
    test('shows the assets grid with every monitored asset', async ({ page }) => {
        await page.goto('/');
        await expect(page.getByRole('heading', { name: 'Monitored assets' })).toBeVisible();

        const grid = page.getByTestId('assets-grid');
        await expect(grid).toBeVisible();
        await expect(page.getByTestId('asset-card')).toHaveCount(expectedAssetCount);
    });

    test('links through to an asset detail page', async ({ page }) => {
        await page.goto('/');
        const firstCard = page.getByTestId('asset-card').first();
        const name = await firstCard.getByTestId('asset-title').textContent();
        await firstCard.click();
        await expect(page.getByTestId('asset-detail-title')).toHaveText(name!.trim());
        await expect(page.getByTestId('fault-form')).toBeVisible();
    });

    for (const { name, location } of [
        { name: 'Noordhaven Tunnel', location: 'Rotterdam, Zuid-Holland' },
        { name: 'Spoorhaven Lift Bridge', location: 'Leiden, Zuid-Holland' },
    ]) {
        test(`keeps ${name} location on details, not starter cards`, async ({ page }) => {
            await page.goto('/');
            const card = page.getByTestId('asset-card').filter({
                has: page.getByRole('heading', { name, exact: true }),
            });

            await expect(card).toBeVisible();
            await expect(card.getByText(location, { exact: true })).toHaveCount(0);
            await card.click();
            await expect(page.getByText(location, { exact: true })).toBeVisible();
        });
    }

    test('has no automatically detectable accessibility violations', async ({ page }) => {
        await page.goto('/');
        const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa'])
            .analyze();
        expect(results.violations).toEqual([]);
    });
});
