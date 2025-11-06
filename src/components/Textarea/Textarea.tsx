import { forwardRef, useId, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, disabled, className, id, rows = 4, ...props }, ref) => {
    const reactId = useId()
    const textareaId = id ?? `textarea-${reactId}`
    const errorId = `textarea-err-${reactId}`

    return (
      <div className="flex w-full flex-col gap-1">
        {label && (
          <label htmlFor={textareaId} className="text-sm font-medium text-[var(--color-text)]">
            {label}
          </label>
        )}

        <textarea
          id={textareaId}
          ref={ref}
          rows={rows}
          disabled={disabled}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'w-full rounded-[var(--radius-md)] border bg-[var(--color-bg)] text-[var(--color-text)]',
            'border-[var(--color-border)] placeholder:text-[var(--color-text-muted)]',
            'px-3 py-2 transition outline-none',
            'focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-1',
            'disabled:cursor-not-allowed disabled:opacity-60',
            error && 'border-[var(--color-danger)] focus:ring-[var(--color-danger)]',
            className,
          )}
          {...props}
        />

        {error && (
          <p id={errorId} className="text-xs text-[var(--color-danger)]">
            {error}
          </p>
        )}
      </div>
    )
  },
)

Textarea.displayName = 'Textarea'
