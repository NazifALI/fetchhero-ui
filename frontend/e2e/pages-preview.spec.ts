import { test, expect } from '@playwright/test';

test('Pages prefix preserves public images and in-app navigation', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1, name: /Find any document/ })).toBeVisible();
  const logo = page.getByAltText('FetchHero — AI document assistant').first();
  await expect(logo).toHaveAttribute('src', '/fetchhero-ui/logo.png');
  await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  const images = await page.locator('img[src*="/docs/"]').evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('src')));
  expect(images.length).toBeGreaterThan(0);
  expect(images.every((src) => src?.startsWith('/fetchhero-ui/docs/'))).toBe(true);
  await page.getByRole('link', { name: 'Blog', exact: true }).first().click();
  await expect(page).toHaveURL(/\/fetchhero-ui\/blog\/chatgpt-for-your-documents$/);
  await page.reload();
  await expect(page.getByRole('link', { name: 'Get Early Access', exact: true }).first()).toBeVisible();
  await page.getByRole('link', { name: 'Get Early Access', exact: true }).first().click();
  await expect(page).toHaveURL(/\/fetchhero-ui\/early-access$/);
});

test('preview removes production analytics and points forms at the dev API', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.route('https://app-fetchhero-dev.azurewebsites.net/api/early/', async (route) => {
    await route.fulfill({ json: { success: true } });
  });
  await page.goto('early-access');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  const input = page.getByRole('textbox');
  await expect(input).toBeVisible();
  await input.fill('Preview Tester');
  const request = page.waitForRequest('https://app-fetchhero-dev.azurewebsites.net/api/early/');
  await input.press('Enter');
  expect((await request).postDataJSON()).toMatchObject({ name: 'Preview Tester' });
  expect(requests.some((url) => url.includes('googletagmanager.com'))).toBe(false);
  expect(requests.some((url) => url.includes('google-analytics.com'))).toBe(false);
});
