import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Switch } from '@/components/Switch/Switch'

const meta: Meta<typeof Switch> = {
  title: 'FormFields/Switch',
  component: Switch,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Switch>

export const Playground: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(false)
    return (
      <Switch
        {...args}
        checked={checked}
        onChange={(e) => {
          console.log('Switch changed:', e.target.checked)
          setChecked(e.target.checked)
        }}
      />
    )
  },
  args: { label: '通知を受け取る' },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Switch size="sm" label="Small" />
      <Switch size="md" label="Medium" />
      <Switch size="lg" label="Large" />
    </div>
  ),
}

export const Disabled: Story = {
  args: { disabled: true, checked: true, label: '無効状態' },
}

export const WithError: Story = {
  args: { error: '必須です', label: '確認' },
}
