import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type ProgressProps = Omit<HTMLAttributes<HTMLDivElement>, 'role'> & {
  value: number // 0-100
  variant?: 'primary' | 'danger'
}

export function Progress({ value, variant = 'primary', className, ...props }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)))
  const bar = variant === 'danger' ? 'bg-[var(--color-danger)]' : 'bg-[var(--color-primary)]'

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className={cn(
        'h-2 w-full overflow-hidden rounded-[var(--radius-full)] bg-[var(--color-bg-soft)]',
        className,
      )}
      {...props}
    >
      <div
        className={cn('h-full transition-[width] duration-300', bar)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
