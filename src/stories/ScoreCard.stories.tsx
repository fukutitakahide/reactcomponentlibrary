import type { Meta, StoryObj } from '@storybook/react'
import { ScoreCard, type ScoreCardProps } from '@/components/ScoreCard/ScoreCard'

const meta: Meta<typeof ScoreCard> = {
  title: 'CBT/ScoreCard',
  component: ScoreCard,
  parameters: { layout: 'centered' },
  args: {
    title: '第3回 模擬試験',
    score: 82,
    total: 100,
    passMark: 70,
    correctCount: 41,
    wrongCount: 9,
    skippedCount: 0,
    timeTakenSec: 38 * 60 + 12,
    finishedAt: '2025-11-04T15:32:00+09:00',
    subjects: [
      { label: '国語', score: 18, total: 25, passMark: 15 },
      { label: '数学', score: 22, total: 25, passMark: 20 },
      { label: '英語', score: 42, total: 50, passMark: 30 },
    ],
  } satisfies Partial<ScoreCardProps>,
}
export default meta
type Story = StoryObj<typeof ScoreCard>

export const Playground: Story = {}

export const Pass: Story = {
  args: { score: 75, passMark: 70 },
}

export const Fail: Story = {
  args: {
    score: 58,
    passMark: 70,
    subjects: [
      { label: '国語', score: 10, total: 25, passMark: 15 },
      { label: '数学', score: 15, total: 25, passMark: 20 },
      { label: '英語', score: 20, total: 50, passMark: 30 },
    ],
  },
}

export const Minimal: Story = {
  args: { title: 'ミニマル', score: 40, total: 100, subjects: [] },
}
