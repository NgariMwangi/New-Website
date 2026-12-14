import { expect, test } from '@playwright/test';

test('hero station images load and visitors can select and pause them', async ({ page }, testInfo) => {
  await page.goto('/');
  const controls = page.getByRole('group', { name: 'Petrol station photographs' });
  const images = page.locator('.hero-carousel-image');
  await expect(images).toHaveCount(5);
  await expect.poll(() => images.evaluateAll(items => items.every(item => (item as HTMLImageElement).complete && (item as HTMLImageElement).naturalWidth > 0))).toBe(true);
  if (testInfo.project.name === 'mobile') {
    await expect(controls.locator('button').first()).toBeHidden();
  } else {
    await expect(controls.getByRole('button', { name: 'Pause image rotation' })).toBeVisible();
    await expect(images.first()).toHaveCSS('object-fit', 'cover');
  }
  if (testInfo.project.name === 'mobile') {
    await expect(images.first()).toHaveCSS('object-fit', 'cover');
    const viewer = await page.locator('.hero-carousel-images').boundingBox();
    const stage = await page.locator('.hero-stage').boundingBox();
    expect(viewer).not.toBeNull();
    expect(stage).not.toBeNull();
    expect(viewer!.width).toBeCloseTo(stage!.width, 0);
    const regions = await page.getByRole('group', { name: 'Regional operations' }).boundingBox();
    expect(regions).not.toBeNull();
    await expect.poll(async () => {
      const current = await page.locator('.hero-carousel-images').boundingBox();
      return current ? Math.abs(current.y + current.height - (regions!.y + regions!.height + 16)) : Infinity;
    }).toBeLessThan(1);
    expect(viewer!.height).toBeLessThan(stage!.height);
    const sizes = await images.evaluateAll(items => items.map(item => ({ width: item.clientWidth, height: item.clientHeight })));
    expect(sizes.every(size => size.width === sizes[0].width && size.height === sizes[0].height)).toBe(true);
    await expect(images.nth(1)).toHaveClass(/is-active/, { timeout: 12000 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    return;
  }
  for (const brand of ['Shell', 'TotalEnergies', 'Puma Energy', 'Oryx Energies', 'Rubis Energies']) {
    const button = controls.getByRole('button', { name: `Show ${brand} station` });
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(controls.getByRole('button', { name: 'Pause image rotation' })).toBeVisible();
    await expect(page.locator('.hero-carousel-image.is-active')).toHaveCSS('opacity', '1');
    await page.locator('.hero').screenshot({ path: `../docs/hero-desktop-${brand.toLowerCase().replaceAll(' ', '-')}.png` });
  }
  await controls.getByRole('button', { name: 'Pause image rotation' }).click();
  await expect(controls.getByRole('button', { name: 'Resume image rotation' })).toBeVisible();
  await controls.getByRole('button', { name: 'Resume image rotation' }).click();
  await page.getByRole('heading', { level: 1 }).click();
  await page.mouse.move(0, 0);
  await expect(controls.getByRole('button', { name: 'Show Shell station' })).toHaveAttribute('aria-pressed', 'true', { timeout: 10000 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('mobile carousel continues automatic rotation without visible controls', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Touch behavior is tested on the mobile project');
  await page.goto('/');
  const images = page.locator('.hero-carousel-image');
  await expect(page.locator('.hero-carousel-stations')).toBeHidden();
  await expect(images.nth(1)).toHaveClass(/is-active/, { timeout: 12000 });
  await expect(images.nth(2)).toHaveClass(/is-active/, { timeout: 12000 });
});

test('reduced motion keeps the hero still', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const controls = page.getByRole('group', { name: 'Petrol station photographs' });
  await expect(controls.getByRole('button', { name: /image rotation/ })).toHaveCount(0);
  if (!isMobile) {
    await controls.getByRole('button', { name: 'Show Oryx Energies station' }).click();
    await expect(controls.getByRole('button', { name: 'Show Oryx Energies station' })).toHaveAttribute('aria-pressed', 'true');
  }
  await expect(page.locator('.hero-carousel-image.is-active')).toHaveCSS('transition-duration', '0s');
});
