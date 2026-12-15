import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { once } from 'node:events';

test.describe('Navigation', () => {
  test('landing page should be public', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('link', { name: /^(Download for Mac|Get Early Access)$/ }).first()).toBeVisible();
  });

  test('Mac CTA downloads the configured DMG or explicitly joins early access', async ({ page }) => {
    await page.goto('/');
    const url = process.env.VITE_MAC_DOWNLOAD_URL;
    if (!url) {
      await expect(page.getByRole('link', { name: 'Download for Mac', exact: true })).toHaveCount(0);
      await page.getByRole('link', { name: 'Get Early Access', exact: true }).first().click();
      await expect(page).toHaveURL(/\/early-access$/);
      return;
    }
    const link = page.getByRole('link', { name: 'Download for Mac', exact: true }).first();
    await expect(link).toHaveAttribute('href', url);
    const installer = createServer((request, response) => {
      if (request.url === url) {
        response.writeHead(302, {
          Location: '/beta/FetchHero-0.2.2.dmg',
          'Cache-Control': 'no-cache, no-store',
        });
        response.end();
        return;
      }
      if (request.url !== '/beta/FetchHero-0.2.2.dmg') {
        response.writeHead(404);
        response.end();
        return;
      }
      response.writeHead(200, {
        'Content-Type': 'application/x-apple-diskimage',
        'Content-Disposition': 'attachment',
      });
      response.end('browser download fixture');
    });
    installer.listen(0, '127.0.0.1');
    await once(installer, 'listening');
    try {
      const address = installer.address();
      if (!address || typeof address === 'string') throw new Error('Expected a local installer fixture');
      // Native downloads bypass page.route; use a real HTTP redirect fixture.
      await page.evaluate((origin) => {
        const base = document.createElement('base');
        base.href = origin;
        document.head.prepend(base);
      }, `http://127.0.0.1:${address.port}/`);
      const downloading = page.waitForEvent('download');
      await link.click();
      const download = await downloading;
      expect(download.suggestedFilename()).toBe('FetchHero-0.2.2.dmg');
      const path = await download.path();
      if (!path) throw new Error('Expected a completed browser download');
      expect(await readFile(path, 'utf8')).toBe('browser download fixture');
    } finally {
      await new Promise<void>((resolve, reject) => installer.close((error) => error ? reject(error) : resolve()));
    }
  });

  test('landing footer identifies the legal entity and support contact', async ({ page }) => {
    await page.goto('/');
    const footer = page.getByRole('contentinfo');
    await footer.scrollIntoViewIfNeeded();

    await expect(footer.getByText(`FetchHero\u2122 \u00a9 ${new Date().getFullYear()} Hero AI Labs LLC. All rights reserved.`, { exact: true })).toBeVisible();
    const supportLink = footer.getByRole('link', { name: 'Email support at support@fetchhero.ai', exact: true });
    await expect(supportLink).toBeVisible();
    await expect(supportLink).toHaveAttribute('href', 'mailto:support@fetchhero.ai');
    await expect(supportLink).toHaveAttribute('title', 'support@fetchhero.ai');
    await expect(supportLink.locator('svg')).toBeVisible();
    await expect(supportLink.locator('..').getByRole('link', { name: 'LinkedIn', exact: true })).toBeVisible();
    await expect(footer.getByText('support@fetchhero.ai', { exact: true })).toHaveCount(0);

    for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      await footer.scrollIntoViewIfNeeded();
      await expect(supportLink).toBeVisible();

      const mailArtwork = await supportLink.locator('svg').evaluate((icon) => {
        if (!(icon instanceof SVGSVGElement)) throw new Error('Mail icon must be an SVG');
        const bounds = icon.getBBox();
        const matrix = icon.getScreenCTM();
        if (!matrix) throw new Error('Mail icon must have a screen transform');
        const stroke = Number.parseFloat(getComputedStyle(icon).strokeWidth);
        return {
          width: (bounds.width + stroke) * matrix.a,
          height: (bounds.height + stroke) * matrix.d,
          y: matrix.f + (bounds.y - stroke / 2) * matrix.d,
        };
      });
      const socialIcon = await footer.getByRole('link', { name: 'LinkedIn', exact: true }).locator('svg').boundingBox();
      if (!socialIcon) throw new Error('Social icon must have visible bounds');
      expect(Math.abs(mailArtwork.width - socialIcon.width)).toBeLessThan(0.5);
      expect(Math.abs(mailArtwork.height - socialIcon.height)).toBeLessThan(0.5);
      expect(Math.abs(mailArtwork.y - socialIcon.y)).toBeLessThan(0.5);
      expect(Math.abs(mailArtwork.y + mailArtwork.height - socialIcon.y - socialIcon.height)).toBeLessThan(0.5);
    }
  });

  test('should redirect account portal to login when not authenticated', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login/);
  });

  test('legacy document route redirects to landing', async ({ page }) => {
    await page.goto('/documents');
    await expect(page).toHaveURL(/\/$/);
  });

  test('legacy chat route redirects to landing', async ({ page }) => {
    await page.goto('/chat');
    await expect(page).toHaveURL(/\/$/);
  });

  test('should show 404 page for unknown routes', async ({ page }) => {
    await page.goto('/unknown-route-xyz');
    await expect(page.locator('body')).toContainText(/not found|404/i);
  });

  test('login page should be accessible without auth', async ({ page }) => {
    const response = await page.goto('/login');
    expect(response?.status()).toBe(200);
  });

  test('register page should be accessible without auth', async ({ page }) => {
    const response = await page.goto('/register');
    expect(response?.status()).toBe(200);
  });
});
