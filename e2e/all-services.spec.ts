import { test, expect } from './fixtures/hardened-test';

test.describe('All 12 Services Master Table Page E2E Suite', () => {
  test('Loads /all-services with 200 OK, renders all 12 services, zero dummy text, and supports goal filtering', async ({ page }) => {
    const res = await page.goto('/all-services', { waitUntil: 'domcontentloaded' });
    expect(res?.status()).toBe(200);

    await expect(page).toHaveTitle(/All 12 Services.*CustomerPilot/i);
    await expect(page.locator('h1')).toContainText('All 12 Services: Problem, Solution & Result');
    await expect(page.locator('text=CustomerPilot — Increase Customers Automatically').first()).toBeVisible();

    // Free tool banner
    await expect(page.locator('text=Free AI Google Review Generator').first()).toBeVisible();

    // Verify all 12 service rows on desktop
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(page.locator('tbody tr')).toHaveCount(12);
    await expect(page.locator('text=GBP Rank Accelerator').first()).toBeVisible();
    await expect(page.locator('text=₹9,999 / 3 Months').first()).toBeVisible();

    // Zero dummy data check
    const bodyText = (await page.locator('body').innerText()).toLowerCase();
    for (const forbidden of ['98765', '12345', 'example.com', 'lorem ipsum']) {
      expect(bodyText).not.toContain(forbidden);
    }

    // Filter tabs work cleanly
    await page.locator('button', { hasText: 'Get New Customers (4)' }).click();
    await expect(page.locator('tbody tr')).toHaveCount(4);

    await page.locator('button', { hasText: 'All 12 Services' }).click();
    await expect(page.locator('tbody tr')).toHaveCount(12);

    // Capture desktop screenshot
    await page.screenshot({ path: 'public/all_services_desktop_verified.png', fullPage: true });

    // Mobile viewport check (390x844)
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('h1')).toBeVisible();
    await page.screenshot({ path: 'public/all_services_mobile_verified.png', fullPage: false });
  });
});
