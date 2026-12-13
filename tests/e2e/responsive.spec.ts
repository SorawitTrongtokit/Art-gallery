import { expect, test } from '@playwright/test';

test('navigation stays inside the header or opens a scrollable menu', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [[320, 568], [844, 390], [1024, 768], [1025, 768], [1366, 768], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    const menu = page.locator('.hamburger-btn');
    if (width <= 1024) {
      await menu.click();
      await expect(page.locator('.nav-link').last()).toBeVisible();
      await page.locator('.nav-link').last().scrollIntoViewIfNeeded();
      await expect(page.locator('.nav-link').last()).toBeInViewport({ ratio: 0.95 });
      await page.keyboard.press('Escape');
      await expect(menu).toBeFocused();
      continue;
    }
    await expect(menu).toBeHidden();
    const fits = await page.locator('.nav-link').evaluateAll(links => {
      const header = document.querySelector('header')!.getBoundingClientRect();
      const brand = document.querySelector('.brand-group')!.getBoundingClientRect();
      return links.every(link => {
        const box = link.getBoundingClientRect();
        return box.left >= 0 && box.right <= innerWidth && box.bottom <= header.bottom
          && (box.top >= brand.bottom || box.left >= brand.right)
          && link.scrollWidth <= link.clientWidth + 1;
      });
    });
    expect(fits, String(width)).toBe(true);
  }
});

test('artwork details stay readable and dismissible after rotation and scrolling', async ({ page }) => {
  await page.goto('/gallery/hugs-of-memories');
  const first = page.locator('[data-artwork]').first();
  await first.click();
  for (const [width, height] of [[320, 568], [568, 320], [390, 844], [844, 390], [820, 1180], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    const body = page.locator('.modal-body');
    expect(await body.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await body.evaluate(el => el.scrollTop = el.scrollHeight);
    await expect(page.locator('.modal-close')).toBeInViewport({ ratio: 1 });
    await expect(page.locator('#modalConcept')).toBeInViewport();
  }
  await page.locator('.modal-close').click();
  await expect(first).toBeFocused();
});
