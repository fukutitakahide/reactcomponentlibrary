import type { Meta, StoryObj } from '@storybook/react'
import { useState, type ChangeEvent } from 'react'
import { Textarea } from '@/components/Textarea/Textarea'

const meta: Meta<typeof Textarea> = {
  title: 'FormFields/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
  argTypes: {
    disabled: { control: 'boolean' },
    rows: { control: { type: 'number', min: 2, max: 12, step: 1 } },
  },
  args: {
    label: '自己紹介',
    placeholder: '自由に入力してください',
    rows: 4,
    disabled: false,
    error: '',
  },
}
export default meta
type Story = StoryObj<typeof Textarea>

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = useState('')
    const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
      setValue(e.target.value)
      args.onChange?.(e)
    }
    return <Textarea {...args} value={value} onChange={handleChange} />
  },
}

export const WithError: Story = {
  args: {
    error: 'この項目は必須です。',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: '入力できません',
  },
}
