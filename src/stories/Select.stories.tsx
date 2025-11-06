import type { Meta, StoryObj } from '@storybook/react'
import { Select } from '@/components/Select/Select'

const meta: Meta<typeof Select> = {
  title: 'FormFields/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  args: {
    label: '都道府県',
    options: [
      { label: '選択してください', value: '' },
      { label: '東京都', value: 'tokyo' },
      { label: '大阪府', value: 'osaka' },
      { label: '愛知県', value: 'aichi' },
    ],
  },
}
export default meta

type Story = StoryObj<typeof Select>

export const Playground: Story = {}
export const Error: Story = { args: { error: '必須項目です' } }
export const Disabled: Story = { args: { disabled: true } }
