import { test, expect } from './fixtures/hardened-test'

test.describe('CustomerPilot Sales Machine Homepage & /growth-os Route E2E', () => {
  test('renders new Sales Machine homepage at / with INR packages and zero placeholders', async ({ page }) => {
    const res = await page.goto('/', { waitUntil: 'domcontentloaded' })
    expect(res?.status()).toBe(200)

    await expect(page).toHaveTitle(/CustomerPilot — Premium Websites & Custom Sales Machines/i)
    await expect(page.locator('h1')).toContainText(/Website Development|Sales Machine/i)
    await expect(page.locator('#packages')).toContainText('₹999')
    await expect(page.locator('#packages')).toContainText('₹4,999')
    await expect(page.locator('#packages')).toContainText('₹34,999')

    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(/lorem ipsum/i)
    expect(bodyText).not.toContain('98765')
  })

  test('renders preserved original Growth OS homepage at /growth-os', async ({ page }) => {
    const res = await page.goto('/growth-os', { waitUntil: 'domcontentloaded' })
    expect(res?.status()).toBe(200)

    await expect(page.locator('h1')).toContainText('Turn Every Walk-in')
    await expect(page.locator('#features')).toContainText('Smart Digital Business Card')
  })

  test('submits inline website inquiry form on / and receives HTTP 201 confirmation', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    await page.fill('#home-inq-name', 'Hitesh Patel')
    await page.fill('#home-inq-contact', '+91 90333 04707')
    await page.fill('#home-inq-biz', 'Cake Connection Vadodara')
    await page.selectOption('#home-inq-pkg', 'E-commerce Website (₹14,999)')

    const [response] = await Promise.all([
      page.waitForResponse((resp) => resp.url().includes('/api/pricing/website-inquiry')),
      page.getByRole('button', { name: /Get My Free Website Proposal/i }).click(),
    ])
    expect(response.status()).toBe(201)
    await expect(page.locator('[role="status"]')).toContainText('Inquiry Confirmed!')
  })
})
