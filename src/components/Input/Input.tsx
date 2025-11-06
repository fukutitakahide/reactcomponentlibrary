import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type Size = 'sm' | 'md' | 'lg'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
  size?: Size
}

/**
 * TextField component
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, size = 'md', disabled, className, ...props }, ref) => {
    const sizeStyles = {
      sm: 'h-8 text-sm px-2',
      md: 'h-10 text-base px-3',
      lg: 'h-12 text-lg px-4',
    }[size]

    return (
      <div className="flex w-full flex-col gap-1">
        {label && (
          <label
            className={cn(
              'font-medium text-[var(--color-fg)]',
              disabled && 'cursor-not-allowed opacity-60',
            )}
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-fg)]',
            'transition-all duration-150 outline-none',
            'placeholder:text-[var(--color-fg-muted)]',
            !error &&
              'focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-1',
            disabled && 'cursor-not-allowed bg-[var(--color-bg-soft)] opacity-70',
            error &&
              'border-[var(--color-danger)] focus:border-[var(--color-danger)] focus:ring-2 focus:ring-[var(--color-danger)] focus:ring-offset-1',
            sizeStyles,
            className,
          )}
          {...props}
        />
        {error && <span className="text-sm text-[var(--color-danger)]">{error}</span>}
      </div>
    )
  },
)

Input.displayName = 'Input'
