import { expect, test } from '@playwright/test'
import { audit } from './audit.js'

test('the three plates keep their dimensions, keyboard focus and manual selection', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page).toHaveTitle(/Bauhaus UI/)
  const poster = page.locator('.plates')
  const next = poster.getByRole('button', { name: 'Next artwork' })
  const previous = poster.getByRole('button', { name: 'Previous artwork' })
  await page.evaluate(() => document.fonts.ready)
  for (const width of [1536, 980, 390, 320]) {
    await page.setViewportSize({ width, height: 900 })
    await expect(poster.getByRole('img', { name: 'Bau resting a paw on a cursor' })).toBeVisible()
    const before = await poster.boundingBox()
    await next.focus()
    await page.keyboard.press('Enter')
    await expect(poster.locator('.tile')).toHaveCount(20)
    const tile = await poster.locator('.tile').first().boundingBox()
    expect(tile!.width).toBeCloseTo(tile!.height, 1)
    await expect(next).toBeFocused()
    await page.keyboard.press('Space')
    await expect(poster.getByRole('img', { name: 'Bau running' })).toBeVisible()
    const after = await poster.boundingBox()
    expect(after!.height).toBeCloseTo(before!.height, 1)
    expect(after!.width).toBeCloseTo(before!.width, 1)
    await next.click()
    await previous.click()
    await expect(poster.getByRole('img', { name: 'Bau running' })).toBeVisible()
    await next.click()
    for (const control of [previous, next]) {
      const bounds = await control.boundingBox()
      expect(bounds!.height).toBeGreaterThanOrEqual(43.99)
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  }
})

test('mobile navigation and search open real, local documentation', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Toggle navigation' })
  await menu.click()
  await page.getByRole('link', { name: 'Components', exact: true }).click()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(page).toHaveURL(/#components$/)
  const search = page.getByRole('button', { name: 'Search components' })
  await search.click()
  await expect(page.getByRole('searchbox')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(search).toBeFocused()
  await search.click()
  await page.getByRole('searchbox').fill('slider')
  await page.getByRole('link', { name: 'Slider', exact: true }).click()
  await expect(page).toHaveURL(/storybook\/\?path=\/docs\/form-slider--docs/)
  await expect(page.locator('#storybook-preview-iframe')).toBeVisible({ timeout: 15000 })
})

test('the expanded sheet supports live controls, dialogs and narrow screens in both themes', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await page.getByRole('link', { name: 'Browse components' }).click()
  await expect(page.getByRole('article')).toHaveCount(8)
  await page.getByRole('switch').uncheck()
  await expect(page.getByRole('switch')).not.toBeChecked()
  const slider = page.getByRole('slider')
  await slider.press('ArrowRight')
  await expect(slider).toHaveValue('73')
  await page.getByRole('tab', { name: 'Grid' }).press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'List' })).toHaveAttribute('aria-selected', 'true')
  await page.getByRole('button', { name: 'Open dialog' }).click()
  await page.getByRole('button', { name: 'Confirm', exact: true }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByText('Changes confirmed')).toBeVisible()
  await page.getByRole('button', { name: 'View all' }).click()
  await expect(page.getByRole('article')).toHaveCount(30)
  for (const width of [1440, 1024, 880, 541, 390, 320]) {
    await page.setViewportSize({ width, height: 900 })
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width)
  }
  await audit(page, 'main')
  await page.getByRole('button', { name: 'Use dark theme' }).click()
  await audit(page, 'main')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-bui-theme', 'dark')
  expect(errors).toEqual([])
})
