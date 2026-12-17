import { test, expect } from './fixtures/hardened-test';

test.describe('Sales Machine 8-Stage Infographic E2E Suite', () => {
  test('Renders #sales-machine on /services/custom-website-development with interactive simulators and zero errors', async ({ page }) => {
    const res = await page.goto('/services/custom-website-development', { waitUntil: 'domcontentloaded' });
    expect(res?.status()).toBe(200);

    const section = page.locator('#sales-machine');
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();

    await expect(section.locator('h2')).toContainText('How Your Website Works as an Automatic Sales Machine');

    // Stage 1 interactive exit-popup demo
    await section.locator('button', { hasText: 'Test Before-Leaving Popup' }).click();
    await expect(section.locator('text=Wait! Before you go...')).toBeVisible();

    // Stage 7 interactive Hindi / Gujarati / English language toggle
    await section.locator('button', { hasText: 'Work 24x7' }).click();
    await expect(section.locator('text=7. Working 24x7')).toBeVisible();
    await section.locator('button', { hasText: 'हिंदी' }).click();
    await expect(section.locator('text=नमस्ते! अभी रात के 2 बजे हैं।')).toBeVisible();
    await section.locator('button', { hasText: 'ગુજરાતી' }).click();
    await expect(section.locator('text=નમસ્તે! અત્યારે રાતના 2 વાગ્યા છે.')).toBeVisible();

    // Stage 8 funnel & monthly report
    await section.locator('button', { hasText: 'Track & Improve' }).click();
    await expect(section.locator('text=Monthly One-Line Report:')).toBeVisible();

    // Zero dummy placeholders check
    const sectionText = (await section.innerText()).toLowerCase();
    for (const forbidden of ['98765', '12345', 'example.com', 'lorem ipsum']) {
      expect(sectionText).not.toContain(forbidden);
    }

    await section.screenshot({ path: 'public/sales_machine_infographic_verified.png' });
  });
});
