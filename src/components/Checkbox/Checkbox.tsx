import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string
  error?: string
  size?: 'sm' | 'md' | 'lg'
}

/**
 * 基本構造：Checkbox
 * - スタイルは後でTailwindで定義
 * - labelクリックでもチェックできるようにlabelでラップ
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, size = 'md', disabled, className, ...props }, ref) => {
    return (
      <div className="flex w-full flex-col gap-1">
        <label
          className={cn(
            'inline-flex w-auto cursor-pointer items-center gap-2 select-none',
            disabled && 'cursor-not-allowed opacity-60',
          )}
        >
          <input
            ref={ref}
            type="checkbox"
            disabled={disabled}
            className={cn(
              'h-4 w-4 cursor-pointer appearance-none rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)]',
              'checked:border-[var(--color-primary)] checked:bg-[var(--color-primary)]',
              'focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-1',
              'disabled:bg-[var(--color-bg-soft)] disabled:opacity-70',
              'transition-all duration-150',
              'bg-contain bg-center bg-no-repeat',
              className,
            )}
            {...props}
          />
          {label && <span>{label}</span>}
        </label>

        {error && <span className="text-sm text-[var(--color-danger)]">{error}</span>}
      </div>
    )
  },
)

Checkbox.displayName = 'Checkbox'
