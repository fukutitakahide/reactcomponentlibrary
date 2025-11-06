import { forwardRef, type SelectHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type Size = 'sm' | 'md' | 'lg'

interface Option {
  label: string
  value: string
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string
  error?: string
  size?: Size
  options: Option[]
}

/**
 * Tailwind styled native <select>
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, size = 'md', disabled, options, className, ...props }, ref) => {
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

        <select
          ref={ref}
          disabled={disabled}
          className={cn(
            'appearance-none rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-fg)]',
            'focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-1',
            'cursor-pointer transition-colors hover:bg-[var(--color-bg-soft)]',
            'bg-no-repeat pr-8',
            sizeStyles,
            disabled && 'cursor-not-allowed bg-[var(--color-bg-soft)] opacity-70',
            error && 'border-[var(--color-danger)] focus:ring-[var(--color-danger)]',
            className,
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {error && <span className="text-sm text-[var(--color-danger)]">{error}</span>}
      </div>
    )
  },
)

Select.displayName = 'Select'
