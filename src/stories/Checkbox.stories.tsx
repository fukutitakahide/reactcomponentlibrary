import type { Meta, StoryObj } from '@storybook/react'
import { useState, type ChangeEvent } from 'react'
import { Checkbox } from '@/components/Checkbox/Checkbox'

const meta: Meta<typeof Checkbox> = {
  title: 'FormFields/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  args: {
    label: '利用規約に同意する',
    checked: false,
  },
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    onChange: { action: 'changed' },
  },
}

export default meta
type Story = StoryObj<typeof Checkbox>

// Playground
export const Playground: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked ?? false)
    const { label, error, size, disabled, onChange } = args

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      setChecked(e.target.checked)
      onChange?.(e)
    }

    return (
      <Checkbox
        label={label}
        error={error}
        size={size}
        disabled={disabled}
        checked={checked}
        onChange={handleChange}
      />
    )
  },
}

// Checked
export const Checked: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(true)
    const { label, error, size, disabled, onChange } = args

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      setChecked(e.target.checked)
      onChange?.(e)
    }

    return (
      <Checkbox
        label={label}
        error={error}
        size={size}
        disabled={disabled}
        checked={checked}
        onChange={handleChange}
      />
    )
  },
  args: { checked: true },
}

// Disabled
export const Disabled: Story = {
  args: { disabled: true },
}

// WithError
export const WithError: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked ?? false)
    const { label, error, size, disabled, onChange } = args

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      setChecked(e.target.checked)
      onChange?.(e)
    }

    return (
      <Checkbox
        label={label}
        error={error}
        size={size}
        disabled={disabled}
        checked={checked}
        onChange={handleChange}
      />
    )
  },
  args: { error: 'この項目は必須です。' },
}
