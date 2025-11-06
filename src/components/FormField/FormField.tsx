import { useId, isValidElement, cloneElement, type ReactElement, type ReactNode } from 'react'
import { cn } from '@/utils/cn'

type ControlEl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

interface FormFieldProps {
  label?: string
  required?: boolean
  helper?: string
  error?: string
  /** 子は通常、Input/Select/Checkbox/Textarea/Switch などの “単一要素” を想定 */
  children: ReactElement
  /** label とコントロールの配置（縦 or 横） */
  layout?: 'stack' | 'inline'
  /** inline時のラベル幅（例: 160, '12rem'） */
  labelWidth?: number | string
  /** 子要素に id が無ければ自動採番した id を付与 */
  id?: string
  className?: string
}

export function FormField({
  label,
  required,
  helper,
  error,
  children,
  layout = 'stack',
  labelWidth = 160,
  id,
  className,
}: FormFieldProps) {
  const reactId = useId()
  const fieldId = id ?? `ff-${reactId}`
  const helperId = helper ? `${fieldId}-helper` : undefined
  const errorId = error ? `${fieldId}-error` : undefined
  const labelStyle =
    layout === 'inline'
      ? { width: typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth }
      : undefined

  // 子に id/aria-* を注入（既にあれば尊重）
  const describedBy = [helperId, errorId].filter(Boolean).join(' ') || undefined
  const child = isValidElement(children)
    ? cloneElement(
        children as ReactElement<any>,
        {
          id: (children.props as any).id ?? fieldId,
          'aria-invalid': error ? true : (children.props as any)['aria-invalid'],
          'aria-describedby': describedBy ?? (children.props as any)['aria-describedby'],
        } as Partial<ControlEl>,
      )
    : children

  const base = (
    <>
      {label && (
        <label
          htmlFor={fieldId}
          className={cn(
            'text-sm font-medium text-[var(--color-text)]',
            layout === 'inline' && 'shrink-0',
          )}
          style={labelStyle}
        >
          {label}
          {required && <span className="ml-1 text-[var(--color-danger)]">*</span>}
        </label>
      )}

      <div
        className={cn(
          'min-w-0',
          layout === 'inline' && 'w-full',
          layout === 'inline' && 'pointer-events-none',
        )}
      >
        {/* 子だけクリック可 */}
        <div className="pointer-events-auto inline-flex w-auto">{child}</div>
        {helper && (
          <p id={helperId} className="mt-1 text-xs text-[var(--color-text-muted)]">
            {helper}
          </p>
        )}
        {error && (
          <p id={errorId} className="mt-1 text-xs text-[var(--color-danger)]">
            {error}
          </p>
        )}
      </div>
    </>
  )

  return (
    <div
      className={cn(
        'w-full',
        layout === 'stack' ? 'flex flex-col gap-1' : 'flex items-start gap-3',
        className,
      )}
    >
      {layout === 'stack' ? base : base}
    </div>
  )
}
