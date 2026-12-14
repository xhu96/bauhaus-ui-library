import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, vi } from 'vitest'
import { ToastProvider } from '../index'
import { MoreSpecimens } from './MoreSpecimens'

function renderSheet() {
  render(
    <ToastProvider>
      <MoreSpecimens />
    </ToastProvider>,
  )
  return userEvent.setup()
}

it('supports removing and restoring a tag and paging without leaving the sheet', async () => {
  const user = renderSheet()
  await user.click(screen.getByRole('button', { name: 'Remove print tag' }))
  expect(screen.getByRole('button', { name: 'Add tag' })).toHaveFocus()
  await user.keyboard('{Enter}')
  expect(screen.getByRole('button', { name: 'Remove print tag' })).toHaveFocus()

  await user.click(screen.getByRole('button', { name: 'Go to next page' }))
  expect(screen.getByRole('button', { name: 'Go to page 2' })).toHaveAttribute('aria-current', 'page')
})

it('edits the pattern inside the drawer and brings focus back after dismissal', async () => {
  const user = renderSheet()
  const trigger = screen.getByRole('button', { name: 'Open drawer' })
  // jsdom provides no layout, but the dialog restores focus only to visible triggers.
  vi.spyOn(trigger, 'getClientRects').mockReturnValue([new DOMRect(0, 0, 132, 44)] as unknown as DOMRectList)
  await user.click(trigger)
  const drawer = within(await screen.findByRole('dialog', { name: 'Pattern study' }))
  const columns = drawer.getByRole('combobox', { name: 'Columns' })
  await user.selectOptions(columns, '6')
  expect(columns).toHaveValue('6')
  expect(
    drawer.getByRole('img', { name: '2 rows of 6 geometric tiles' }).querySelectorAll('svg'),
  ).toHaveLength(12)
  await user.keyboard('{Escape}')
  expect(trigger).toHaveFocus()

  await user.click(screen.getByRole('button', { name: 'Show toast' }))
  expect(await screen.findByText('Hello from Bau!')).toBeVisible()
})
