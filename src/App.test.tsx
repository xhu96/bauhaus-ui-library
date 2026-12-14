import { version } from '../package.json'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { componentCatalog } from './site/catalog'

afterEach(() => {
  document.documentElement.classList.remove('dark')
  document.documentElement.removeAttribute('data-bui-theme')
  window.localStorage.clear()
  vi.restoreAllMocks()
})

describe('Bauhaus UI showcase', () => {
  it('pairs Bau with the original 20-tile board and leaves focus on the manual control', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)
    expect(screen.getByRole('img', { name: /Bau resting a paw on a cursor/ })).toBeVisible()
    const next = screen.getByRole('button', { name: 'Next artwork' })
    await user.click(next)
    expect(container.querySelectorAll('.hb .tile')).toHaveLength(20)
    expect(next).toHaveFocus()
    await user.click(screen.getByRole('button', { name: 'Previous artwork' }))
    expect(screen.getByRole('img', { name: /Bau resting a paw on a cursor/ })).toBeVisible()
  })

  it('keeps all 30 interactive samples and built docs reachable from the sheet', async () => {
    const user = userEvent.setup()
    render(<App />)
    const section = within(screen.getByRole('region', { name: 'Components' }))
    expect(section.getAllByRole('article')).toHaveLength(8)
    await user.click(section.getByRole('button', { name: 'View all' }))
    const samples = await section.findAllByRole('article')
    expect(samples).toHaveLength(componentCatalog.length)
    for (const [name, id] of componentCatalog) {
      expect(section.getByRole('link', { name: name + ' documentation' })).toHaveAttribute(
        'href',
        './storybook/?path=/docs/' + id + '--docs',
      )
    }
    await user.click(section.getByRole('button', { name: 'Show less' }))
    expect(section.getAllByRole('article')).toHaveLength(8)
  })

  it('moves focus into the mobile menu and closes on Escape or tabbing out', async () => {
    const user = userEvent.setup()
    render(<App />)
    // jsdom does not apply the mobile breakpoint.
    const toggle = screen.getByLabelText('Toggle navigation')
    toggle.style.display = 'flex'
    const nav = within(screen.getByRole('navigation', { name: 'Primary navigation' }))
    toggle.focus()
    await user.keyboard('{Enter}')
    expect(nav.getByRole('link', { name: 'Components' })).toHaveFocus()
    await user.tab()
    expect(nav.getByRole('link', { name: 'Foundations' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(toggle).toHaveFocus()
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.keyboard('{Enter}')
    nav.getByRole('link', { name: 'Docs' }).focus()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Search components' })).toHaveFocus()
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('filters every family, announces empty results, and returns focus after Escape', async () => {
    const user = userEvent.setup()
    render(<App />)
    const trigger = screen.getByRole('button', { name: 'Search components' })
    // jsdom has no layout. Give the opener a visible rect for tabbable.
    vi.spyOn(trigger, 'getClientRects').mockReturnValue([new DOMRect(0, 0, 44, 44)] as unknown as DOMRectList)
    await user.click(trigger)
    const search = screen.getByRole('searchbox', { name: 'Search all components' })
    expect(search).toHaveFocus()
    await user.type(search, '  cheCKBox')
    const results = within(screen.getByRole('dialog'))
    expect(results.getByRole('link', { name: 'Checkbox' })).toHaveAttribute(
      'href',
      './storybook/?path=/docs/form-checkbox--docs',
    )
    await user.type(search, 'z')
    expect(results.getByText(/No components match/)).toBeVisible()
    await user.keyboard('{Escape}')
    expect(trigger).toHaveFocus()
    await user.click(trigger)
    expect(within(screen.getByRole('dialog')).getAllByRole('link')).toHaveLength(componentCatalog.length)
  })

  it('persists the theme and works even if storage becomes unavailable', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Use dark theme' }))
    expect(window.localStorage.getItem('bauhaus-theme')).toBe('dark')
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    await user.click(screen.getByRole('button', { name: 'Use light theme' }))
    expect(document.documentElement).toHaveAttribute('data-bui-theme', 'light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('opens and cancels a real dialog', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Open dialog' }))
    const dialog = screen.getByRole('dialog', { name: 'Confirm changes' })
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('copies the release install command and stylesheet import', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Copy install command' }))
    expect(await navigator.clipboard.readText()).toBe(
      `npm install https://github.com/xhu96/bauhaus-ui-library/releases/download/v${version}/bauhaus-ui-library-${version}.tgz`,
    )
    await user.click(screen.getByRole('button', { name: 'Copy imports' }))
    expect(await navigator.clipboard.readText()).toContain("import 'bauhaus-ui-library/styles.css'")
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'))
    await user.click(screen.getByRole('button', { name: 'Copy imports' }))
    expect(await screen.findByText('Copy failed')).toBeVisible()
  })
})
