import { expect, test } from '@playwright/test';

test('entrance renders with navigation', async ({ page }) => {
  await page.goto('/explore');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('WE ENGINEER WHAT COMES NEXT.');
  await expect(page.getByRole('navigation', { name: 'Environments' }).getByRole('button')).toHaveCount(9);
});

test('nav travels to an environment and the rail selects an object', async ({ page }) => {
  await page.goto('/explore');
  await page.getByRole('button', { name: 'EXPERTISE' }).click();
  await expect(page.getByText('02 / ENGINEERING UNIVERSE')).toBeVisible({ timeout: 10_000 });
  await page.getByRole('button', { name: 'Frontend Architecture' }).click();
  await expect(page.getByRole('complementary', { name: 'Selected object' })).toContainText('Frontend Architecture');
  await page.keyboard.press('Escape');
});

test('contact form validates before sending', async ({ page }) => {
  await page.goto('/explore');
  await page.getByRole('button', { name: 'CONTACT' }).click();
  await page.getByRole('button', { name: 'SEND MESSAGE' }).click({ timeout: 15_000 });
  await expect(page.getByText('Enter your name.')).toBeVisible();
});

test('open sky end screen links back to contact', async ({ page }) => {
  await page.goto('/explore');
  await page.getByRole('button', { name: 'SKY', exact: true }).click();
  const sky = page.getByRole('region', { name: 'Open sky' });
  await expect(sky).toContainText('INFINITE POSSIBILITIES', { timeout: 15_000 });
  await sky.getByRole('button', { name: 'START A PROJECT' }).click();
  await expect(page.getByRole('button', { name: 'SEND MESSAGE' })).toBeVisible({ timeout: 15_000 });
});

test('W-01 greets, and the guided tour can be started and stopped', async ({ page }) => {
  await page.goto('/explore');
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
  await page.goto('/explore');
  // the greeting proves the client (and the scene) is running before we click
  await expect(page.getByRole('status').filter({ hasText: 'AI GUIDE' })).toContainText("I'm W-01", { timeout: 15_000 });
  await page.getByRole('button', { name: 'ENTER THE UNIVERSE' }).click();
  await expect(page.getByRole('button', { name: 'STOP TOUR' })).toBeVisible();
  await expect(page.getByText('02 / ENGINEERING UNIVERSE')).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole('complementary', { name: 'Selected object' })).toContainText('Digital Product Engineering', {
    timeout: 45_000,
  });
});

test.describe('classic home page', () => {
  test('hero, sections and the link to the 3D universe', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('WE ENGINEER WHAT COMES NEXT.');
    await expect(page.getByRole('heading', { level: 2, name: 'Projects we built.' })).toBeAttached();
    await expect(page.getByRole('heading', { level: 3, name: 'Batima ERP — construction management' })).toBeAttached();
    await page.getByRole('link', { name: 'START A PROJECT' }).click();
    await expect(page.locator('#contact-title')).toBeInViewport();
    await page.getByRole('link', { name: 'EXPLORE IN 3D' }).first().click();
    await expect(page).toHaveURL(/\/explore$/);
    await expect(page.getByRole('navigation', { name: 'Environments' })).toBeVisible();
    await page.getByRole('link', { name: 'BACK TO SITE' }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('the page scrolls and the contact form validates', async ({ page }) => {
    await page.goto('/');
    await page.mouse.wheel(0, 1500);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
    const contact = page.locator('#contact');
    await contact.getByRole('button', { name: 'SEND MESSAGE' }).click();
    await expect(contact.getByText('Enter your name.')).toBeVisible();
  });
});

test('legal notice and privacy policy are linked from the footer and the form', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('contentinfo').getByRole('link', { name: 'LEGAL NOTICE' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Legal notice');
  await expect(page.getByRole('heading', { level: 2, name: 'Hosting' })).toBeVisible();
  await page.getByRole('contentinfo').getByRole('link', { name: 'PRIVACY' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Privacy policy');
  await expect(page.getByText('This website sets no cookies')).toBeVisible();
  await page.goto('/');
  await page.locator('#contact').getByRole('link', { name: 'Privacy policy' }).click();
  await expect(page).toHaveURL(/\/privacy$/);
});

test('robots, sitemap and share image are served', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain('Sitemap:');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of ['/explore', '/legal', '/privacy']) expect(sitemap).toContain(`${path}</loc>`);
  const og = await request.get('/opengraph-image');
  expect(og.status()).toBe(200);
  expect(og.headers()['content-type']).toBe('image/png');
});
