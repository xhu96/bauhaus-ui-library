import { expect, type Page } from '@playwright/test'
import { resolve } from 'node:path'
import type { AxeResults } from 'axe-core'

export async function audit(page: Page, selector: string) {
  await page.evaluate(async () => {
    await Promise.allSettled(
      document
        .getAnimations()
        .filter((animation) => animation.effect?.getComputedTiming().iterations !== Infinity)
        .map((animation) => animation.finished),
    )
  })
  await page.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  let result:
    { id: string; targets: AxeResults['violations'][number]['nodes'][number]['target'][] }[] | null = null
  await expect
    .poll(async () => {
      result = await page.evaluate(async (scope) => {
        const axe = (
          window as unknown as { axe: { run: (root: string, options: object) => Promise<AxeResults> } }
        ).axe
        try {
          const result = await axe.run(scope, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
          })
          return result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))
        } catch (error) {
          // Storybook's own afterEach scan can still be finishing after its play function.
          if (error instanceof Error && error.message.includes('Axe is already running')) return null
          throw error
        }
      }, selector)
      return result !== null
    })
    .toBe(true)
  expect(result).toEqual([])
}
