import { test, expect } from './fixtures/hardened-test'

test.describe('CustomerPilot Homepage, /packages & /growth-os E2E', () => {
  test('renders OpenHands CustomerPilot homepage at / with all sections and zero placeholders', async ({ page }) => {
    const res = await page.goto('/', { waitUntil: 'domcontentloaded' })
    expect(res?.status()).toBe(200)

    await expect(page.locator('h1')).toContainText(/Professional Website Development by CustomerPilot/i)
    await expect(page.locator('body')).toContainText('Website Designing Company')
    await expect(page.locator('#about')).toContainText('ABOUT US')
    await expect(page.locator('body')).toContainText('Our Recent Website')

    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(/lorem ipsum/i)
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
