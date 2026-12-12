import { expect, test } from '@playwright/test';

test('entrance renders with navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('WE ENGINEER WHAT COMES NEXT.');
  await expect(page.getByRole('navigation', { name: 'Environments' }).getByRole('button')).toHaveCount(9);
});

test('nav travels to an environment and the rail selects an object', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'EXPERTISE' }).click();
  await expect(page.getByText('02 / ENGINEERING UNIVERSE')).toBeVisible({ timeout: 10_000 });
  await page.getByRole('button', { name: 'Frontend Architecture' }).click();
  await expect(page.getByRole('complementary', { name: 'Selected object' })).toContainText('Frontend Architecture');
  await page.keyboard.press('Escape');
});

test('contact form validates before sending', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'CONTACT' }).click();
  await page.getByRole('button', { name: 'SEND MESSAGE' }).click({ timeout: 15_000 });
  await expect(page.getByText('Enter your name.')).toBeVisible();
});

test('open sky end screen links back to contact', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'SKY', exact: true }).click();
  const sky = page.getByRole('region', { name: 'Open sky' });
  await expect(sky).toContainText('INFINITE POSSIBILITIES', { timeout: 15_000 });
  await sky.getByRole('button', { name: 'START A PROJECT' }).click();
  await expect(page.getByRole('button', { name: 'SEND MESSAGE' })).toBeVisible({ timeout: 15_000 });
});

test('W-01 greets, and the guided tour can be started and stopped', async ({ page }) => {
  await page.goto('/');
  const bubble = page.getByRole('status').filter({ hasText: 'AI GUIDE' });
  await expect(bubble).toContainText("I'm W-01", { timeout: 10_000 });
  const tour = page.getByRole('button', { name: 'GUIDED TOUR' });
  await tour.click();
  await expect(page.getByRole('button', { name: 'STOP TOUR' })).toHaveAttribute('aria-pressed', 'true');
  await expect(bubble).toContainText('Follow me');
  await page.getByRole('button', { name: 'STOP TOUR' }).click();
  await expect(page.getByRole('button', { name: 'GUIDED TOUR' })).toHaveAttribute('aria-pressed', 'false');
});

test('entering the universe starts the tour and presents the first object', async ({ page }) => {
  // The tour flies to the zone, speaks its line, then presents objects: ~15 s by design, slower on software WebGL.
  test.setTimeout(90_000);
  await page.goto('/');
  // the greeting proves the client (and the scene) is running before we click
  await expect(page.getByRole('status').filter({ hasText: 'AI GUIDE' })).toContainText("I'm W-01", { timeout: 15_000 });
  await page.getByRole('button', { name: 'ENTER THE UNIVERSE' }).click();
  await expect(page.getByRole('button', { name: 'STOP TOUR' })).toBeVisible();
  await expect(page.getByText('02 / ENGINEERING UNIVERSE')).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole('complementary', { name: 'Selected object' })).toContainText('Digital Product Engineering', {
    timeout: 45_000,
  });
});
