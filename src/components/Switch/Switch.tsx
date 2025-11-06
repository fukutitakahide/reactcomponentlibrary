// src/components/Switch/Switch.tsx
import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string
  error?: string
  size?: 'sm' | 'md' | 'lg'
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, error, size = 'md', disabled, className, ...props }, ref) => {
    const S = {
      sm: {
        track: 'h-4 w-7',
        knob: 'after:h-3 after:w-3 after:top-[2px] after:left-[2px]',
        move: 'peer-checked:after:translate-x-3',
      },
      md: {
        track: 'h-6 w-10',
        knob: 'after:h-4 after:w-4 after:top-1   after:left-1',
        move: 'peer-checked:after:translate-x-4',
      },
      lg: {
        track: 'h-7 w-12',
        knob: 'after:h-5 after:w-5 after:top-1   after:left-1',
        move: 'peer-checked:after:translate-x-5',
      },
    }[size]

    return (
      <div className="flex w-full flex-col gap-1">
        <label
          className={cn(
            'inline-flex w-auto cursor-pointer items-center gap-2 select-none',
            disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
          )}
        >
          <input
            ref={ref}
            type="checkbox"
            disabled={disabled}
            className="peer sr-only"
            {...props}
          />
          {/* track（兄弟） */}
          <span
            aria-hidden
            className={cn(
              'relative inline-flex rounded-full transition-colors duration-200',
              'bg-[var(--color-border)] peer-checked:bg-[var(--color-primary)]',
              // ノブ（::after）をここで定義
              'after:absolute after:rounded-full after:bg-[var(--color-bg)] after:content-[""]',
              'after:transition-transform after:duration-200',
              S.track,
              S.knob,
              S.move,
              className,
            )}
          />
          {label && <span className="text-sm text-[var(--color-text)]">{label}</span>}
        </label>
        {error && <p className="text-xs text-[var(--color-danger)]">{error}</p>}
      </div>
    )
  },
)

Switch.displayName = 'Switch'
