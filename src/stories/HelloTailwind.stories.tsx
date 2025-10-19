import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta = {
  title: 'Example/HelloTailwind',
}
export default meta

export const Default: StoryObj = {
  render: () => (
    <div className="rounded-[var(--radius-md)] bg-[--color-bg] p-6 text-[--color-fg] shadow-[var(--shadow-1)]">
      <h1 className="text-3xl font-bold text-[--color-primary]">Hello Tailwind ✨</h1>
      <p>Tailwind v4 + tokens.css が Storybook 上で動作中！</p>
    </div>
  ),
}
