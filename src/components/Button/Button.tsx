import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/utils/cn'

type Variant = 'solid' | 'outline' | 'ghost'
type Color = 'primary' | 'secondary' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  color?: Color
  size?: Size
  children: ReactNode
  className?: string
}

/**
 * Multi-variant Button component
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'solid', color = 'primary', size = 'md', className, children, ...props }, ref) => {
    const base = 'inline-flex items-center justify-center font-medium rounded-[var(--radius-md)]'

    const sizeStyles = {
      sm: 'h-8 px-3 text-sm',
      md: 'h-10 px-4 text-base',
      lg: 'h-12 px-5 text-lg',
    }[size]

    const colorVars = {
      primary: {
        solid: 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)]',
        outline:
          'border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] hover:text-white',
        ghost:
          'text-[var(--color-primary)] bg-transparent hover:bg-[var(--color-primary-hover)] hover:text-white',
      },
      secondary: {
        solid:
          'bg-[var(--color-secondary)] text-[var(--color-fg)] hover:bg-[var(--color-secondary-hover)]',
        outline:
          'border-2 border-[var(--color-secondary)] text-[var(--color-fg)] bg-transparent hover:bg-[var(--color-secondary-hover)] hover:text-white',
        ghost:
          'text-[var(--color-fg)] bg-transparent hover:bg-[var(--color-secondary-hover)] hover:text-white',
      },
      danger: {
        solid: 'bg-[var(--color-danger)] text-white hover:bg-[var(--color-danger-hover)]',
        outline:
          'border-2 border-[var(--color-danger)] text-[var(--color-danger)] bg-transparent hover:bg-[var(--color-danger-hover)] hover:text-white',
        ghost: 'text-[var(--color-danger)] hover:bg-[var(--color-danger-hover)] hover:text-white',
      },
    }

    return (
      <button
        ref={ref}
        className={cn(base, sizeStyles, colorVars[color][variant], className)}
        {...props}
      >
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
