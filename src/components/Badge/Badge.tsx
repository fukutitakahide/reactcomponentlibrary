import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: 'info' | 'success' | 'warning' | 'danger'
}

export function Badge({ variant = 'info', className, ...props }: BadgeProps) {
  const tone =
    variant === 'info'
      ? 'bg-[var(--color-success-soft)] text-[var(--color-success)]'
      : variant === 'warning'
        ? 'bg-[var(--color-warning-soft)] text-[var(--color-warning)]'
        : variant === 'danger'
          ? 'bg-[var(--color-danger-soft)] text-[var(--color-danger)]'
          : 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[var(--radius-full)] px-2 py-0.5 text-xs font-medium',
        tone,
        className,
      )}
      {...props}
    />
  )
}
