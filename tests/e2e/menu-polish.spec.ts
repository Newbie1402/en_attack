import { expect, test } from '@playwright/test';

test('menu collection surfaces render local art and responsive controls', async ({ page }) => {
  const failedAssets: string[] = [];
  page.on('response', (response) => {
    if (response.url().includes('/assets/') && response.status() >= 400) {
      failedAssets.push(`${response.status()} ${response.url()}`);
    }
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.getByRole('img', { name: 'Én phi công SnowGraph' })).toBeVisible();
  await page.screenshot({
    path: 'artifacts/visual-qa/menu-polish/home-1440x900.png',
    fullPage: false,
  });

  await page.goto('/campaign');
  await expect(page.locator('.node-orb img').first()).toBeVisible();
  await page.screenshot({
    path: 'artifacts/visual-qa/menu-polish/campaign-1440x900.png',
    fullPage: false,
  });

  await page.goto('/bestiary');
  await page.getByRole('button', { name: 'Đội én' }).click();
  await expect(page.locator('.bestiary-card')).toHaveCount(3);
  await page.screenshot({
    path: 'artifacts/visual-qa/menu-polish/bestiary-swallow-1440x900.png',
    fullPage: false,
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/settings');
  await expect(page.getByRole('heading', { name: 'Cài đặt chuyến bay' })).toBeVisible();
  await expect(page.locator('.settings-layout')).toBeVisible();
  await page.screenshot({
    path: 'artifacts/visual-qa/menu-polish/settings-390x844.png',
    fullPage: false,
  });

  expect(failedAssets).toEqual([]);
});
