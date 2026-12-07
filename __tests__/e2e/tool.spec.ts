import { test, expect, type Page } from '@playwright/test';

test('tool loads with correct title', async ({ page }) => {
  await page.goto('/');
  const title = await page.title();
  expect(title).toContain('Crontab Expression Builder');
});

test('tool shell renders canvas and toolbar without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto('/');
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('toolbar').first()).toBeVisible();
  expect(errors).toHaveLength(0);
});
