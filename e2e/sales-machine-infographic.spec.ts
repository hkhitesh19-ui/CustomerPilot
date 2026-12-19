import { test, expect } from './fixtures/hardened-test';

test.describe('Sales Machine 8-Stage Infographic E2E Suite', () => {
  test('Renders upgraded #sales-machine with package dimming, payback calculator, and 24x7 language toggle', async ({ page }) => {
    const res = await page.goto('/services/custom-website-development', { waitUntil: 'domcontentloaded' });
    expect(res?.status()).toBe(200);

    const section = page.locator('#sales-machine');
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();

    await expect(section.locator('h2')).toContainText('Not just a website. A Sales Machine.');

    // Package filter upsell dimming check (explicitly lock Stage 1 first)
    await section.locator('button', { hasText: 'Get Traffic' }).click();
    await section.locator('button', { hasText: 'Lead Machine' }).click();
    await expect(section.locator('text=2 of 5 features in this stage are in Lead Machine')).toBeVisible();
    await section.locator('button', { hasText: 'All features' }).click();

    // Stage 2 interactive exit-popup demo
    await section.locator('button', { hasText: 'Capture Leads' }).click();
    await section.locator('button', { hasText: 'Test Before-Leaving Popup' }).click();
    await expect(section.locator('text=Wait! Before you go...')).toBeVisible();

    // Stage 7 interactive Hindi / Gujarati / English language toggle
    await section.locator('button', { hasText: 'Work 24x7' }).click();
    await expect(section.locator('text=7. Work 24x7')).toBeVisible();
    await section.locator('button', { hasText: 'हिंदी' }).click();
    await expect(section.locator('text=नमस्ते! अभी रात के 2 बजे हैं।')).toBeVisible();
    await section.locator('button', { hasText: 'ગુજરાતી' }).click();
    await expect(section.locator('text=નમસ્તે! અત્યારે રાતના 2 વાગ્યા છે.')).toBeVisible();

    // Payback calculator & Audit CTA
    await expect(section.locator('text=How much extra money can it bring?')).toBeVisible();
    await expect(section.locator('text=Start with a free Sales Machine Audit')).toBeVisible();

    // Zero dummy placeholders check
    const sectionText = (await section.innerText()).toLowerCase();
    for (const forbidden of ['98765', '12345', 'example.com', 'lorem ipsum']) {
      expect(sectionText).not.toContain(forbidden);
    }

    await section.screenshot({ path: 'public/sales_machine_infographic_verified.png' });
  });
});
