import { expect, test } from '@playwright/test'

test('Bau is drawn with visible inline SVG shapes without loading images', async ({ page }) => {
  const images: string[] = []
  page.on('request', (request) => {
    if (
      request.resourceType() === 'image' &&
      !/\/favicon\.(ico|svg)$/.test(new URL(request.url()).pathname)
    ) {
      images.push(request.url())
    }
  })
  await page.goto('/bau/')
  for (const section of ['.bau-hero', '.bau-expression-rail', '.bau-pose-grid']) {
    await expect(page.locator(section).locator('svg[data-bui-mascot]').first()).toBeVisible()
  }
  await expect(page.locator('main :is(img, picture, image, feImage, foreignObject, canvas)')).toHaveCount(0)
  const artwork = page.locator('main svg[data-bui-mascot]')
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    // On narrow screens the duplicate annotated figure gives way to text labels.
    const visible = artwork.filter({ visible: true })
    await expect(visible).toHaveCount(width === 375 ? 12 : 13)
    const invalid = await visible.evaluateAll((drawings: SVGSVGElement[]) =>
      drawings.flatMap((svg) => {
        const pose = svg.dataset.buiMascot
        if (/data:image\/|href="(?!#)/i.test(svg.outerHTML)) return [`${pose}: embedded image`]
        if (!svg.querySelector('[data-part="nose"]')?.getBoundingClientRect().width) {
          return [`${pose}: no visible nose`]
        }

        // Measure against the viewBox, not the wider letterboxed gallery slot.
        const matrix = svg.getScreenCTM()!
        const { width, height } = svg.viewBox.baseVal
        const shapes = svg.querySelectorAll(
          ':is([data-part="dog-unit"], [data-part="portrait-unit"]) :is(path, rect, circle, ellipse, polygon, polyline, line)',
        )
        return [...shapes].flatMap((shape) => {
          const box = shape.getBoundingClientRect()
          const fits =
            box.left >= matrix.e - 1 &&
            box.top >= matrix.f - 1 &&
            box.right <= matrix.e + width * matrix.a + 1 &&
            box.bottom <= matrix.f + height * matrix.d + 1
          return fits ? [] : [`${pose}: ${shape.closest('[data-part]')?.getAttribute('data-part')}`]
        })
      }),
    )
    expect(invalid, `Invalid Bau drawings at ${width}px`).toEqual([])
  }
  expect(images).toEqual([])
})

test('the running stride keeps four paws separate and above the ground', async ({ page }) => {
  await page.goto('/bau/')
  await page.locator('.bau-pose-grid').getByRole('button', { name: 'Running' }).click()
  for (const section of ['.bau-hero', '.bau-pose-grid']) {
    const dog = page.locator(`${section} [data-bui-mascot="running"]`)
    const ground = await dog
      .locator('[data-part="scene"] path')
      .evaluate((line) => line.getBoundingClientRect().top)
    const paws = await dog
      .locator('[data-part="paw"]')
      .evaluateAll((feet) =>
        feet.map((foot) => foot.getBoundingClientRect().toJSON()).sort((a, b) => a.left - b.left),
      )
    expect(paws).toHaveLength(4)
    for (const [i, paw] of paws.entries()) {
      expect(paw.width).toBeGreaterThan(0)
      expect(paw.bottom).toBeLessThan(ground)
      if (i) expect(paw.left).toBeGreaterThan(paws[i - 1].right)
    }
  }
})

test('the tag hangs straight down from the collar in each pose', async ({ page }) => {
  await page.goto('/bau/')
  const tags = page.locator('.bau-pose-grid [data-part="tag"]')
  await expect(tags).toHaveCount(4)
  for (const tag of await tags.all()) {
    const { offset, drop } = await tag.evaluate((group) => {
      const loop = group.querySelector('rect')!.getBoundingClientRect()
      const disc = group.querySelector('circle')!.getBoundingClientRect()
      return {
        offset: disc.x + disc.width / 2 - (loop.x + loop.width / 2),
        drop: disc.y + disc.height / 2 - loop.bottom,
      }
    })
    expect(Math.abs(offset)).toBeLessThan(0.5)
    expect(drop).toBeGreaterThan(0)
  }
})

test('Bau shows six expressions and keeps the pose example synchronized with pointer and keyboard selection', async ({
  page,
}) => {
  await page.goto('/bau/')
  const expressions = page.locator('.bau-expression-rail')
  await expect(expressions.getByRole('img')).toHaveCount(6)
  for (const expression of ['Curious', 'Focused', 'Happy', 'Playful', 'Proud', 'Calm']) {
    await expect(expressions.getByRole('img', { name: `Bau — ${expression}`, exact: true })).toBeVisible()
  }

  const gallery = page.getByRole('region', { name: 'Pose gallery' })
  const sitting = gallery.getByRole('button', { name: /^Sitting/ })
  const running = gallery.getByRole('button', { name: /^Running/ })
  const standing = gallery.getByRole('button', { name: /^Standing/ })
  const working = gallery.getByRole('button', { name: /^Working/ })
  await expect(sitting).toHaveAttribute('aria-pressed', 'true')
  await expect(sitting.locator('[data-part="cursor"]')).toBeVisible()
  for (const pose of [sitting, standing, working]) {
    await expect(pose.locator('[data-part="smile"]')).toBeVisible()
    await expect(pose.locator('[data-part="closed-mouth"]')).toHaveCount(0)
  }
  await expect(running.locator('[data-part="closed-mouth"]')).toBeVisible()
  await expect(running.locator('[data-part="smile"]')).toHaveCount(0)

  const api = page.getByRole('region', { name: 'Component API' })
  const hero = page.locator('.bau-hero svg[data-bui-mascot]')
  await expect(hero.locator('[data-part="cursor"]')).toBeVisible()
  const facingLeft = await hero.evaluate((svg) => {
    const nose = svg.querySelector('[data-part="nose"]')!.getBoundingClientRect()
    const head = svg.querySelector('[data-part="head"]')!.getBoundingClientRect()
    return nose.left + nose.width / 2 < head.left + head.width / 2
  })
  expect(facingLeft).toBe(true)
  await expect(api.locator('code')).toHaveText(
    '<BauhausMascot pose="sitting" expression="playful" direction="left" scene />',
  )
  await running.click()
  await expect(running).toHaveAttribute('aria-pressed', 'true')
  await expect(sitting).toHaveAttribute('aria-pressed', 'false')
  await expect(hero.locator('[data-part="cursor"]')).toHaveCount(0)
  await expect(api.locator('code')).toHaveText(
    '<BauhausMascot pose="running" expression="focused" direction="left" scene />',
  )
  await expect(api.getByRole('button', { name: 'Running', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )

  const keyboardWorking = api.getByRole('button', { name: 'Working', exact: true })
  await keyboardWorking.focus()
  await page.keyboard.press('Space')
  await expect(keyboardWorking).toBeFocused()
  await expect(working).toHaveAttribute('aria-pressed', 'true')
  await expect(running).toHaveAttribute('aria-pressed', 'false')
  await expect(api.locator('code')).toHaveText(
    '<BauhausMascot pose="working" expression="happy" direction="left" scene />',
  )

  await standing.focus()
  await page.keyboard.press('Enter')
  await expect(standing).toBeFocused()
  await expect(standing).toHaveAttribute('aria-pressed', 'true')
  await expect(api.locator('code')).toHaveText(
    '<BauhausMascot pose="standing" expression="happy" direction="left" scene />',
  )
})

test('Bau keeps its expression and pose panels visible without overflow in both themes and responsive layouts', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const theme of ['Light', 'Dark']) {
    await page.goto('/')
    const toggle = page.getByRole('button', { name: `Use ${theme.toLowerCase()} theme` })
    await expect(page.getByRole('button', { name: /Use (light|dark) theme/ })).toBeVisible()
    if (await toggle.count()) await toggle.click()
    await page.goto('/bau/')
    await expect(page.locator('html')).toHaveAttribute('data-bui-theme', theme.toLowerCase())

    for (const width of [320, 390, 901, 1280]) {
      await page.setViewportSize({ width, height: 900 })
      await expect(page.locator('.bau-expression-rail svg')).toHaveCount(6)
      await expect(page.locator('.bau-pose-grid svg')).toHaveCount(4)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)

      for (const artwork of await page.locator('.bau-expression-rail svg, .bau-pose-grid svg').all()) {
        await expect(artwork).toBeVisible()
        const bounds = await artwork.evaluate((svg) => {
          const panel = svg.closest('figure, button')!.getBoundingClientRect()
          const image = svg.getBoundingClientRect()
          const art = svg.closest('.bau-pose-art')
          // Pose scenes deliberately overscan their SVG viewport, then clip to
          // the art panel. Verify the visible result rather than its hidden bleed.
          const clip = art ? art.getBoundingClientRect() : panel
          return {
            panel: { left: panel.left, right: panel.right, top: panel.top, bottom: panel.bottom },
            visible: {
              left: Math.max(image.left, clip.left),
              right: Math.min(image.right, clip.right),
              top: Math.max(image.top, clip.top),
              bottom: Math.min(image.bottom, clip.bottom),
            },
            clipped: art ? getComputedStyle(art).overflow : null,
          }
        })
        if (bounds.clipped) expect(bounds.clipped).toBe('hidden')
        expect(bounds.visible.right).toBeGreaterThan(bounds.visible.left)
        expect(bounds.visible.bottom).toBeGreaterThan(bounds.visible.top)
        expect(bounds.visible.left).toBeGreaterThanOrEqual(bounds.panel.left - 0.5)
        expect(bounds.visible.right).toBeLessThanOrEqual(bounds.panel.right + 0.5)
        expect(bounds.visible.top).toBeGreaterThanOrEqual(bounds.panel.top - 0.5)
        expect(bounds.visible.bottom).toBeLessThanOrEqual(bounds.panel.bottom + 0.5)
        expect(bounds.visible.left).toBeGreaterThanOrEqual(-0.5)
        expect(bounds.visible.right).toBeLessThanOrEqual(width + 0.5)
      }
    }

    const contrast = await page.locator('.bau-page').evaluate((element) => {
      const style = getComputedStyle(element)
      const luminance = (color: string) => {
        const channels = color
          .match(/[\d.]+/g)!
          .slice(0, 3)
          .map(Number)
          .map((channel) => {
            const value = channel / 255
            return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
          })
        return channels.reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0)
      }
      const [lighter, darker] = [luminance(style.color), luminance(style.backgroundColor)].sort(
        (a, b) => b - a,
      )
      return (lighter + 0.05) / (darker + 0.05)
    })
    expect(contrast).toBeGreaterThanOrEqual(4.5)
  }
})
