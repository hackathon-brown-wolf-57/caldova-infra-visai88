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

    test('shows a location label on every asset card', async ({ page }) => {
        await page.goto('/');
        const locationLabels = page.getByTestId('asset-card').getByTestId('asset-location');
        await expect(locationLabels).toHaveCount(expectedAssetCount);
    });

    for (const { name, location } of [
        { name: 'Noordhaven Tunnel', location: 'Rotterdam, Zuid-Holland' },
        { name: 'Spoorhaven Lift Bridge', location: 'Leiden, Zuid-Holland' },
    ]) {
        test(`shows ${name} location on its card and details page`, async ({ page }) => {
            const card = page.getByTestId('asset-card').filter({
                has: page.getByRole('heading', { name, exact: true }),
            });

            await test.step('card on the list page shows the location label', async () => {
                await page.goto('/');
                await expect(card).toBeVisible();
                await expect(card.getByTestId('asset-location')).toHaveText(location);
            });

            await test.step('detail page shows the same location', async () => {
                await card.click();
                await expect(page.getByText(location, { exact: true })).toBeVisible();
            });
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
