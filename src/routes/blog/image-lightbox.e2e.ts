import { expect, test } from '@playwright/test';

test('article image opens in a dialog and closes with Escape', async ({ page }) => {
	await page.goto('/blog/coin-basket');

	const image = page.locator('.prose img.zoomable').first();
	await expect(image).toBeVisible();
	await image.click();

	const dialog = page.locator('dialog.lightbox');
	await expect(dialog).toBeVisible();
	await expect(dialog.locator('img')).toBeVisible();

	await page.keyboard.press('Escape');
	await expect(dialog).not.toBeVisible();
});
