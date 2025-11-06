import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/Card/Card'
import { Badge } from '@/components/Badge/Badge'
import { Progress } from '@/components/Progress/Progress'
import { Button } from '@/components/Button/Button'

export type ScoreCardProps = HTMLAttributes<HTMLDivElement> & {
  title?: string
  score: number
  total: number
  passMark?: number
  correctCount?: number
  wrongCount?: number
  skippedCount?: number
  timeTakenSec?: number
  finishedAt?: Date | string
  subjects?: { label: string; score: number; total: number; passMark?: number }[]
  onReview?: () => void
  onDownloadPdf?: () => void
  onRetry?: () => void
}

const fmtTime = (sec?: number) => {
  if (sec == null) return '-'
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function ScoreCard({
  title,
  score,
  total,
  passMark = 0,
  correctCount,
  wrongCount,
  skippedCount,
  timeTakenSec,
  finishedAt,
  subjects,
  onReview,
  onDownloadPdf,
  onRetry,
  className,
  ...divProps
}: ScoreCardProps) {
  const rate = total > 0 ? Math.round((score / total) * 100) : 0
  const isPass = score >= passMark
  const variant = isPass ? 'success' : 'danger'

  return (
    <Card className={cn('w-full max-w-3xl', className)} {...divProps}>
      <CardHeader className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge variant={variant as any}>{isPass ? 'Pass' : 'Fail'}</Badge>
          {title && <h3 className="text-lg font-semibold text-[var(--color-text)]">{title}</h3>}
        </div>
        <div className="text-sm text-[var(--color-text-muted)]">
          {finishedAt ? new Date(finishedAt).toLocaleString() : ''}
        </div>
      </CardHeader>

      <CardContent>
        {/* メイン数値 */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-4xl font-bold text-[var(--color-text)]">
              {score} <span className="text-base font-medium opacity-70">/ {total}</span>
            </div>
            <div
              className={cn(
                'mt-1 text-sm',
                isPass ? 'text-[var(--color-primary)]' : 'text-[var(--color-danger)]',
              )}
            >
              達成率 {rate}%
            </div>
          </div>
          <div className="text-sm text-[var(--color-text-muted)]">
            所要時間{' '}
            <span className="font-medium text-[var(--color-text)]">{fmtTime(timeTakenSec)}</span>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <Progress value={rate} variant={isPass ? 'primary' : 'danger'} />
        </div>

        {/* メトリクス */}
        <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-[var(--radius-md)] bg-[var(--color-bg-soft)] p-3">
            <div className="text-[var(--color-text-muted)]">正答</div>
            <div className="font-semibold text-[var(--color-primary)]">{correctCount ?? '-'}</div>
          </div>
          <div className="rounded-[var(--radius-md)] bg-[var(--color-bg-soft)] p-3">
            <div className="text-[var(--color-text-muted)]">誤答</div>
            <div className="font-semibold text-[var(--color-danger)]">{wrongCount ?? '-'}</div>
          </div>
          <div className="rounded-[var(--radius-md)] bg-[var(--color-bg-soft)] p-3">
            <div className="text-[var(--color-text-muted)]">未回答</div>
            <div className="font-semibold text-[var(--color-text)]">{skippedCount ?? '-'}</div>
          </div>
        </div>

        {/* 科目別（任意） */}
        {subjects && subjects.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-2 md:grid-cols-3">
            {subjects.map((s) => {
              const pct = s.total > 0 ? Math.round((s.score / s.total) * 100) : 0
              const isPass = s.score >= (s.passMark ?? passMark)
              const variant = isPass ? 'primary' : 'danger'
              return (
                <div
                  key={s.label}
                  className="rounded-[var(--radius-md)] border border-[var(--color-border)] p-3"
                >
                  <div className="text-sm font-medium text-[var(--color-text)]">{s.label}</div>
                  <div className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {s.score} / {s.total}（{pct}%）
                  </div>
                  <div className="mt-2">
                    <Progress value={pct} variant={variant} />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex items-center justify-end gap-3">
        <Button variant="outline" onClick={onReview}>
          解答・解説を見る
        </Button>
        <Button variant="ghost" onClick={onDownloadPdf}>
          PDFダウンロード
        </Button>
        <Button variant="solid" color="primary" onClick={onRetry}>
          もう一度受験
        </Button>
      </CardFooter>
    </Card>
  )
}
