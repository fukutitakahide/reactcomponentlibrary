import type { Meta, StoryObj } from '@storybook/react'
import { Input } from '@/components/Input/Input'

const meta: Meta<typeof Input> = {
  title: 'FormFields/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  args: {
    label: 'Username',
    placeholder: 'Enter your name',
    size: 'md',
  },
  argTypes: {
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
  },
}
export default meta

type Story = StoryObj<typeof Input>

export const Playground: Story = {}
export const Error: Story = {
  args: {
    error: 'This field is required',
  },
}
export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
