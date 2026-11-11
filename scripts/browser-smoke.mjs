import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
const base = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:3000';
await mkdir('docs', { recursive: true });
try {
 for (const [name, width, height] of [['desktop', 1440, 1000], ['tablet', 1080, 900], ['mobile', 390, 844]]) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  assert.match(await page.locator('h1').innerText(), /powers East Africa/i);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${name} horizontal overflow`);
  await page.screenshot({ path: `docs/home-${name}.png`, fullPage: true });
  await page.locator('.hero').screenshot({ path: `docs/hero-${name}.png` });
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  assert.deepEqual(axe.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, message: n.failureSummary })) })), [], `${name} accessibility`);
  if (name === 'desktop') {
   await page.getByRole('button', { name: 'Expand Services', exact: true }).click();
   await expect(page.getByRole('heading', { name: 'One partner. Every stage.' })).toBeVisible();
   await page.screenshot({ path: 'docs/navbar-services-desktop.png' });
   await page.getByRole('button', { name: 'Expand Services', exact: true }).focus();
   await page.keyboard.press('Escape');
   await expect(page.getByRole('button', { name: 'Expand Services', exact: true })).toBeFocused();
   await page.getByRole('button', { name: 'Expand Products & Spare Parts', exact: true }).click();
   await expect(page.locator('#main-nav').getByRole('link', { name: /Controllers/ })).toBeVisible();
   await page.locator('#main-nav').getByRole('link', { name: /Controllers/ }).click();
   await expect(page.getByRole('status')).toHaveText('2 products found');
   await page.goto(base, { waitUntil: 'networkidle' });
  }
  if (name !== 'desktop') {
   await page.getByRole('button', { name: 'Open menu' }).click();
   await page.getByRole('button', { name: 'Close menu' }).focus();
   await page.keyboard.press('Shift+Tab');
   await expect(page.locator('.site-mobile-contact a').last()).toBeFocused();
   await page.keyboard.press('Tab');
   await expect(page.getByRole('button', { name: 'Close menu' })).toBeFocused();
   assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden');
   await page.getByRole('button', { name: 'Expand Services', exact: true }).click();
   await page.screenshot({ path: `docs/navbar-${name}.png` });
   await page.locator('#main-nav').getByRole('link', { name: /^Tank Installation & Calibration/ }).click();
   await expect(page.locator('h1')).toHaveText('Tank Installation & Calibration');
   await page.getByRole('button', { name: 'Open menu' }).click();
   await page.keyboard.press('Escape');
   assert.equal(await page.getByRole('button', { name: 'Open menu' }).evaluate(el => el === document.activeElement), true);
  }
  await page.goto(`${base}/products`);
  await page.getByRole('searchbox').fill('Fusion');
  assert.equal(await page.getByRole('status').innerText(), '2 products found');
  await page.getByRole('heading', { name: 'Fusion V3', exact: true }).click();
  await page.getByRole('link', { name: 'Request a Quotation', exact: true }).first().click();
  assert.match(await page.getByRole('link', { name: 'Prepare Quotation Email' }).getAttribute('href'), /Fusion%20V3/);
  await page.goto(`${base}/projects`);
  await page.getByRole('combobox', { name: /Country/ }).selectOption('Tanzania');
  assert.equal(await page.getByRole('status').innerText(), '1 projects found');
  assert.deepEqual(errors, []);
  console.log(`${name}: homepage, overflow, accessibility, navigation, product search, quotation context and project filtering passed`);
  await context.close();
 }
} finally { await browser.close(); }
