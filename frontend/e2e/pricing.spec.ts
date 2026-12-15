import { test, expect } from '@playwright/test';

for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 1000 }]) {
  test(`public pricing and app-first actions at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/#pricing');
    const pricing = page.locator('#pricing');
    await expect(pricing.getByRole('heading', { name: /Generous free trial/ })).toBeVisible();
    await expect(pricing.getByText('for 14 days')).toBeVisible();
    await expect(pricing.getByText('$59.99', { exact: true })).toBeVisible();
    await pricing.getByRole('switch', { name: 'Yearly billing' }).click();
    await expect(pricing.getByText('$6.99', { exact: true })).toBeVisible();
    await expect(pricing.getByRole('link')).toHaveCount(2);
    for (const link of await pricing.getByRole('link').all()) {
      expect(await link.getAttribute('href')).toMatch(/^(\/beta\/FetchHero-latest\.dmg|\/early-access)$/);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  });
}
