import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Pagination } from './Pagination'

describe('Pagination', () => {
  it('uses the last available page after filtering without firing a change on render', async () => {
    const change = vi.fn()
    const { rerender } = render(<Pagination page={9} count={10} onPageChange={change} />)
    rerender(<Pagination page={9} count={2} onPageChange={change} />)
    expect(screen.getByRole('button', { current: 'page' })).toHaveTextContent('2')
    expect(screen.getByRole('button', { name: 'Go to next page' })).toBeDisabled()
    expect(change).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole('button', { name: 'Go to previous page' }))
    expect(change).toHaveBeenCalledWith(1)
  })

  it.each([NaN, Infinity, -1, 0.5, Number.MAX_VALUE])('omits invalid page counts (%s)', (count) => {
    render(<Pagination page={1} count={count} onPageChange={vi.fn()} />)
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
  })

  it('limits oversized sibling windows while keeping both endpoints and the active page', () => {
    const { container } = render(
      <Pagination page={500} count={1000} siblingCount={1000} onPageChange={vi.fn()} />,
    )
    const pages = container.querySelectorAll('button[aria-label^="Go to page "]')
    expect(pages.length).toBeLessThan(1000)
    expect(pages[0]).toHaveTextContent('1')
    expect(pages[pages.length - 1]).toHaveTextContent('1000')
    expect(container.querySelector('[aria-current="page"]')).toHaveTextContent('500')
  })

  it.each([
    [NaN, Infinity, 1],
    [-5, NaN, 1],
    [4.7, -3, 4],
    [7.2, 1.5, 7],
  ])('uses valid integer pages for page=%s and siblingCount=%s', async (page, siblingCount, expected) => {
    const change = vi.fn()
    render(<Pagination page={page} count={12.9} siblingCount={siblingCount} onPageChange={change} />)
    expect(screen.getByRole('button', { current: 'page' })).toHaveTextContent(String(expected))
    expect(screen.getByRole('button', { name: 'Go to page 12' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Go to next page' }))
    expect(change).toHaveBeenCalledWith(expected + 1)
  })

  it('keeps first, current, last, previous, and next visible on mobile', () => {
    render(<Pagination page={3} count={10} onPageChange={() => {}} />)

    expect(screen.getByRole('button', { name: 'Go to page 1' })).not.toHaveAttribute('data-mobile-hidden')
    expect(screen.getByRole('button', { name: 'Go to page 3' })).not.toHaveAttribute('data-mobile-hidden')
    expect(screen.getByRole('button', { name: 'Go to page 10' })).not.toHaveAttribute('data-mobile-hidden')
    expect(screen.getByRole('button', { name: 'Go to page 2' })).toHaveAttribute('data-mobile-hidden', 'true')
    expect(screen.getByRole('button', { name: 'Go to page 4' })).toHaveAttribute('data-mobile-hidden', 'true')
  })

  it('triggers onPageChange when clicking numbered page and prev/next controls', async () => {
    const user = userEvent.setup()
    const handlePageChange = vi.fn()
    render(<Pagination page={2} count={5} onPageChange={handlePageChange} />)

    await user.click(screen.getByRole('button', { name: 'Go to page 4' }))
    expect(handlePageChange).toHaveBeenCalledWith(4)

    await user.click(screen.getByRole('button', { name: 'Go to previous page' }))
    expect(handlePageChange).toHaveBeenCalledWith(1)

    await user.click(screen.getByRole('button', { name: 'Go to next page' }))
    expect(handlePageChange).toHaveBeenCalledWith(3)
  })

  it('disables previous button on first page and next button on last page', () => {
    const { rerender } = render(<Pagination page={1} count={5} onPageChange={() => {}} />)
    expect(screen.getByRole('button', { name: 'Go to previous page' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Go to next page' })).not.toBeDisabled()

    rerender(<Pagination page={5} count={5} onPageChange={() => {}} />)
    expect(screen.getByRole('button', { name: 'Go to previous page' })).not.toBeDisabled()
    expect(screen.getByRole('button', { name: 'Go to next page' })).toBeDisabled()
  })
})
