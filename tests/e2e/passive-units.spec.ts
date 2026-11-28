import { expect, test } from '@playwright/test';

test('shows mine as a tactical passive unit in the campaign UI', async ({ page }) => {
  await page.goto('/play/L2');
  await expect(page.getByRole('button', { name: /Én mìn/ })).toBeVisible();
  await expect(page.locator('.unit-card')).toHaveCount(5);
  await page.goto('/bestiary');
  await page.getByRole('button', { name: 'Đội én' }).click();
  await expect(page.getByText('Én khiên')).toBeVisible();
  await expect(page.getByText('Én mìn')).toBeVisible();
});
