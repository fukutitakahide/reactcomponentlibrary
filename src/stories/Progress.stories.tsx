import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Progress } from '@/components/Progress/Progress'

const meta: Meta<typeof Progress> = {
  title: 'Foundation/Progress',
  component: Progress,
  parameters: { layout: 'centered' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    variant: {
      control: 'select',
      options: ['primary', 'danger'],
    },
  },
  args: {
    value: 62,
    variant: 'primary',
  },
}
export default meta
type Story = StoryObj<typeof Progress>

export const Playground: Story = {
  render: (args) => {
    const [val, setVal] = useState(args.value ?? 62)
    return (
      <div className="w-[420px] space-y-4">
        <Progress {...args} value={val} />
        <div className="flex items-center gap-3 text-sm">
          <button
            type="button"
            className="rounded-md border border-[var(--color-border)] px-2 py-1"
            onClick={() => setVal((v) => Math.max(0, v - 10))}
          >
            -10
          </button>
          <button
            type="button"
            className="rounded-md border border-[var(--color-border)] px-2 py-1"
            onClick={() => setVal((v) => Math.min(100, v + 10))}
          >
            +10
          </button>
          <span className="text-[var(--color-text-muted)]">value: {val}%</span>
        </div>
      </div>
    )
  },
}

export const Danger: Story = {
  args: { value: 35, variant: 'danger' },
  render: (args) => (
    <div className="w-[420px]">
      <Progress {...args} />
    </div>
  ),
}
