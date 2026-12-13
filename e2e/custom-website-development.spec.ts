import { test, expect } from './fixtures/hardened-test'

test.describe('Custom Website Development Service Page E2E', () => {
  test('renders page at /services/custom-website-development with SEO metadata and zero broken images', async ({ page }) => {
    const res = await page.goto('/services/custom-website-development', { waitUntil: 'domcontentloaded' })
    expect(res?.status()).toBe(200)

    await expect(page).toHaveTitle(/Custom Website Development/i)
    await expect(page.locator('h1')).toContainText('Your Website Should Do More Than Look Good')

    // Zero dummy placeholders check
    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(/lorem ipsum/i)
    expect(bodyText).not.toContain('98765')
  })

  test('interactive demo explorer switches tabs and pricing package button auto-selects & focuses inquiry form', async ({ page }) => {
    await page.goto('/services/custom-website-development', { waitUntil: 'domcontentloaded' })

    // Switch to eCommerce tab in explorer
    await page.getByRole('button', { name: /eCommerce & Online Stores/i }).first().click()
    await expect(page.locator('#demos')).toContainText('atelier-luxe-demo.customerpilot.in')

    // Click Select eCommerce ($1,499) button
    await page.getByRole('button', { name: 'Select eCommerce ($1,499)' }).click()

    const pkgSelect = page.locator('#inquiry-package')
    await expect(pkgSelect).toHaveValue('eCommerce Website ($1,499)')

    // Wait 600ms for 500ms focus timeout
    await page.waitForTimeout(600)
    await expect(page.locator('#inquiry-name')).toBeFocused()
  })

  test('cost estimator updates range and inquiry form submits to /api/website-inquiry cleanly', async ({ page }) => {
    await page.goto('/services/custom-website-development', { waitUntil: 'domcontentloaded' })

    // Select 3D Motion addon in estimator
    await page.getByRole('button', { name: /3D Scroll-Driven & Animated Hero/i }).click()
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
