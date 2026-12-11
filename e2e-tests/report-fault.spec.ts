import { test, expect } from '@playwright/test';

test.describe('Fault report flow', () => {
    test('submits a fault report and shows a confirmation', async ({ page }) => {
        await page.goto('/');
        await page.getByTestId('asset-card').first().click();

        await expect(page.getByTestId('fault-form')).toBeVisible();
        await page.getByTestId('fault-name').fill('Alex de Vries');
        await page.getByTestId('fault-email').fill('alex@example.com');
        await page.getByTestId('fault-category').selectOption('Lighting');
        await page
            .getByTestId('fault-description')
            .fill('Two lights are out near the tunnel entrance.');
        await page.getByTestId('fault-reference').fill('Entrance zone, north tube');
        await page.getByTestId('fault-submit').click();

        await expect(page).toHaveURL(/\/thanks\/?$/);
        await expect(page.getByTestId('thanks')).toBeVisible();
        await expect(
            page.getByRole('heading', { name: 'Fault report received' }),
        ).toBeVisible();
    });

    test('submits with only the required fields filled', async ({ page }) => {
        await page.goto('/');
        await page.getByTestId('asset-card').first().click();
        await page.getByTestId('fault-name').fill('Sam Jansen');
        await page.getByTestId('fault-email').fill('sam@example.com');
        await page.getByTestId('fault-category').selectOption('Other');
        await page.getByTestId('fault-description').fill('Gate alarm keeps sounding.');
        await page.getByTestId('fault-submit').click();
        await expect(page).toHaveURL(/\/thanks\/?$/);
    });
});
