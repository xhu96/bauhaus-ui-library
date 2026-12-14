import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { type BauhausColor } from '@/lib/types'
import { useFormFieldSemantics } from './FormFieldContext'

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  color?: BauhausColor
}

/**
 * Native range input with a primary-colored track and circular thumb.
 */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  {
    color = 'red',
    className,
    style,
    disabled,
    id,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    'aria-required': ariaRequired,
    ...props
  },
  ref,
) {
  const semantics = useFormFieldSemantics(ariaDescribedBy)
  const accent = `rgb(var(--bui-${color}))`

  return (
    <div
      className={cn(
        'bui-reset',
        'bui-slider bui-flex bui-w-full bui-items-center',
        semantics.invalid && 'bui-border-3 bui-border-bred',
        disabled && 'bui-cursor-not-allowed bui-opacity-50',
        className,
      )}
    >
      <input
        ref={ref}
        id={id ?? semantics.controlId}
        type="range"
        disabled={disabled}
        aria-describedby={semantics.describedBy}
        aria-required={ariaRequired}
        aria-invalid={ariaInvalid ?? (semantics.invalid || undefined)}
        className="bui-reset bui-h-11 bui-w-full bui-cursor-pointer disabled:bui-cursor-not-allowed"
        style={{ color: accent, accentColor: accent, ...style }}
        {...props}
      />
    </div>
  )
})
