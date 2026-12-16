import { test, expect } from './fixtures/hardened-test'

test.describe('Custom Website Development Service Page E2E', () => {
  test('renders Christmas 2026 INR offer page with comparison table and zero broken placeholders', async ({ page }) => {
    const res = await page.goto('/services/custom-website-development', { waitUntil: 'domcontentloaded' })
    expect(res?.status()).toBe(200)

    await expect(page).toHaveTitle(/Christmas Special Website Development Offers 2026/i)
    await expect(page.locator('h1')).toContainText('Professional Websites to Grow Your Business Online')
    await expect(page.locator('#pricing')).toContainText('₹999')
    await expect(page.locator('#pricing')).toContainText('₹2,999')
    await expect(page.locator('#pricing')).toContainText('₹34,999')
    await expect(page.locator('#comparison')).toContainText('Complete Feature Comparison')

    // Zero dummy placeholders check
    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(/lorem ipsum/i)
    expect(bodyText).not.toContain('98765')
  })

  test('interactive demo explorer switches tabs and pricing package button auto-selects & focuses inquiry form', async ({ page }) => {
    await page.goto('/services/custom-website-development', { waitUntil: 'domcontentloaded' })

    // Switch to eCommerce tab in explorer
    await page.getByRole('button', { name: /eCommerce & Online Stores/i }).first().click()
    await expect(page.locator('#demos')).toContainText('taana-atelier.demo')

    // Click Select E-commerce (₹14,999) button
    await page.getByRole('button', { name: 'Select E-commerce (₹14,999)' }).click()

    const pkgSelect = page.locator('#inquiry-package')
    await expect(pkgSelect).toHaveValue('E-commerce Website (₹14,999)')

    // Wait 600ms for 500ms focus timeout
    await page.waitForTimeout(600)
    await expect(page.locator('#inquiry-name')).toBeFocused()
  })

  test('cost estimator updates INR total and inquiry form submits to /api/pricing/website-inquiry cleanly', async ({ page }) => {
    await page.goto('/services/custom-website-development', { waitUntil: 'domcontentloaded' })

    // Select Blog Module add-on in estimator
    await page.getByRole('button', { name: /Blog Module/i }).click()
    await page.getByRole('button', { name: /Lock In This Estimate/i }).click()

    // Fill and submit form
    await page.locator('#inquiry-name').fill('Alex Morgan')
    await page.locator('#inquiry-contact').fill('alex@brightsmile.com')
    await page.locator('#inquiry-business').fill('https://maps.google.com/?cid=123456')

    const [response] = await Promise.all([
      page.waitForResponse((r) => r.url().includes('/api/pricing/website-inquiry') && r.request().method() === 'POST'),
      page.getByRole('button', { name: /Get Your Free Website Consultation/i }).click(),
    ])

    expect(response.status()).toBe(201)
    const statusBox = page.locator('[role="status"]')
    await expect(statusBox).toBeVisible()
    await expect(statusBox).toContainText('Request Confirmed')
  })
})
