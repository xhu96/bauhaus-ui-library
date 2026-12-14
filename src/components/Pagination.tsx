import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { solidColor, type BauhausColor } from '@/lib/types'

export interface PaginationProps {
  /** Current page, 1-based. */
  page: number
  /** Total number of pages. */
  count: number
  onPageChange: (page: number) => void
  /** Pages shown on each side of the current page. */
  siblingCount?: number
  /** Fill color for the active page. */
  color?: BauhausColor
  className?: string
  'aria-label'?: string
  previousLabel?: string
  nextLabel?: string
  getPageLabel?: (page: number) => string
}

const ELLIPSIS = 'ellipsis'
// Bound the rendered window even when a caller passes the total as siblingCount.
const MAX_SIBLINGS = 100

function range(start: number, end: number): number[] {
  const out: number[] = []
  for (let i = start; i <= end; i++) out.push(i)
  return out
}

/**
 * Builds the list of page items, inserting ellipsis markers where the range is
 * truncated. Always shows the first and last page.
 */
function buildItems(page: number, count: number, siblingCount: number): (number | typeof ELLIPSIS)[] {
  // first + last + current + 2*siblings + 2 ellipsis slots
  const totalSlots = siblingCount * 2 + 5
  if (count <= totalSlots) {
    return range(1, count)
  }

  const leftSibling = Math.max(page - siblingCount, 1)
  const rightSibling = Math.min(page + siblingCount, count)

  const showLeftEllipsis = leftSibling > 2
  const showRightEllipsis = rightSibling < count - 1

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftItemCount = siblingCount * 2 + 3
    return [...range(1, leftItemCount), ELLIPSIS, count]
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightItemCount = siblingCount * 2 + 3
    return [1, ELLIPSIS, ...range(count - rightItemCount + 1, count)]
  }

  return [1, ELLIPSIS, ...range(leftSibling, rightSibling), ELLIPSIS, count]
}

/**
 * Bauhaus pagination: square bordered Prev/Next controls and numbered page
 * buttons with ellipsis truncation. The active page fills with a solid color.
 */
export function Pagination({
  page: requestedPage,
  count: total,
  onPageChange,
  siblingCount: siblings = 1,
  color = 'ink',
  className,
  'aria-label': ariaLabel = 'Pagination',
  previousLabel = 'Go to previous page',
  nextLabel = 'Go to next page',
  getPageLabel = (page) => `Go to page ${page}`,
}: PaginationProps) {
  const count = Math.trunc(total)
  if (!Number.isSafeInteger(count) || count < 1) return null

  const page = Number.isFinite(requestedPage) ? Math.min(count, Math.max(1, Math.trunc(requestedPage))) : 1
  const siblingCount = Number.isFinite(siblings)
    ? Math.min(MAX_SIBLINGS, Math.max(0, Math.trunc(siblings)))
    : 1

  const items = buildItems(page, count, siblingCount)
  const atStart = page <= 1
  const atEnd = page >= count
  const mobileEssential = (item: number) => item === 1 || item === page || item === count

  const squareBase =
    'bui-press bui-inline-flex bui-h-10 bui-w-10 bui-shrink-0 bui-items-center bui-justify-center bui-border-3 bui-border-ink bui-bg-surface bui-font-display bui-text-sm bui-font-semibold bui-text-ink'

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        'bui-reset',
        'bui-pagination bui-flex bui-max-w-full bui-items-center bui-justify-center bui-gap-2',
        className,
      )}
    >
      <button
        type="button"
        aria-label={previousLabel}
        disabled={atStart}
        onClick={() => onPageChange(page - 1)}
        className={cn(
          'bui-reset',
          squareBase,
          'bui-press-hard hover:bui-bg-paper-dark disabled:bui-cursor-not-allowed disabled:bui-opacity-50 disabled:bui-shadow-none',
        )}
      >
        <ChevronLeft className="bui-reset bui-h-5 bui-w-5 rtl:bui-rotate-180" aria-hidden />
      </button>

      {items.map((item, i) => {
        if (item === ELLIPSIS) {
          return (
            <span
              key={`ellipsis-${i}`}
              aria-hidden
              data-mobile-hidden="true"
              className="bui-reset bui-inline-flex bui-h-10 bui-w-10 bui-items-center bui-justify-center bui-font-display bui-text-sm bui-font-semibold bui-text-ink-muted"
            >
              &hellip;
            </span>
          )
        }

        const isActive = item === page
        return (
          <button
            key={item}
            type="button"
            aria-label={getPageLabel(item)}
            aria-current={isActive ? 'page' : undefined}
            data-mobile-hidden={mobileEssential(item) ? undefined : 'true'}
            onClick={() => onPageChange(item)}
            className={cn(
              'bui-reset',
              squareBase,
              'bui-press-hard',
              isActive ? cn(solidColor[color], 'bui-shadow-hard') : 'hover:bui-bg-paper-dark',
            )}
          >
            {item}
          </button>
        )
      })}

      <button
        type="button"
        aria-label={nextLabel}
        disabled={atEnd}
        onClick={() => onPageChange(page + 1)}
        className={cn(
          'bui-reset',
          squareBase,
          'bui-press-hard hover:bui-bg-paper-dark disabled:bui-cursor-not-allowed disabled:bui-opacity-50 disabled:bui-shadow-none',
        )}
      >
        <ChevronRight className="bui-reset bui-h-5 bui-w-5 rtl:bui-rotate-180" aria-hidden />
      </button>
    </nav>
  )
}
