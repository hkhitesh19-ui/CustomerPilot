import { test, expect } from './fixtures/hardened-test'

test.describe('CustomerPilot Homepage, /packages, /custom-website-development & /growth-os E2E', () => {
  test('renders OpenHands CustomerPilot homepage at / with Growth OS header/footer and upscaled hero', async ({ page }) => {
    const res = await page.goto('/', { waitUntil: 'domcontentloaded' })
    expect(res?.status()).toBe(200)

    await expect(page.locator('h1')).toContainText(/Professional Website Development by CustomerPilot/i)
    await expect(page.locator('header')).toContainText('Products')
    await expect(page.locator('footer')).toContainText('24/7 WhatsApp: +91 90333 04707')
    await expect(page.locator('body')).toContainText('Website Designing Company')
    await expect(page.locator('#about')).toContainText('ABOUT US')
    await expect(page.locator('body')).toContainText('Our Recent Website')

    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(/lorem ipsum/i)
    expect(bodyText).not.toContain('98765')
  })

  test('renders /services/custom-website-development cleanly with India-first INR copy', async ({ page }) => {
    const res = await page.goto('/services/custom-website-development', { waitUntil: 'domcontentloaded' })
    expect(res?.status()).toBe(200)

    const bodyText = await page.locator('body').innerText()
    expect(bodyText).toContain('₹999')
    expect(bodyText).toContain('₹4,999')
    expect(bodyText).toContain('Click-to-Call Integration')
    expect(bodyText).not.toContain('$79/mo')
    expect(bodyText).not.toContain('$148')
    expect(bodyText).not.toContain('Copy Project Inquiry')
    expect(bodyText).not.toContain('98765')
  })

  test('renders /packages route cleanly', async ({ page }) => {
    const res = await page.goto('/packages', { waitUntil: 'domcontentloaded' })
    expect(res?.status()).toBe(200)

    const bodyText = await page.locator('body').innerText()
    expect(bodyText.length).toBeGreaterThan(200)
    expect(bodyText).not.toMatch(/lorem ipsum/i)
  })

  test('renders preserved original Growth OS homepage at /growth-os', async ({ page }) => {
    const res = await page.goto('/growth-os', { waitUntil: 'domcontentloaded' })
    expect(res?.status()).toBe(200)

    await expect(page.locator('h1')).toContainText('Turn Every Walk-in')
    await expect(page.locator('#features')).toContainText('Smart Digital Business Card')
  })
})
