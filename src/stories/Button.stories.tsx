import type { Meta, StoryObj } from '@storybook/react'
import { Button } from '@/components/Button/Button'

const meta: Meta<typeof Button> = {
  title: 'FormFields/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  args: {
    children: 'Button',
    variant: 'solid',
    color: 'primary',
    size: 'md',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['solid', 'outline', 'ghost'],
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'danger'],
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
  },
}
export default meta

type Story = StoryObj<typeof Button>

export const Playground: Story = {}

export const PrimarySolid: Story = {
  args: { variant: 'solid', color: 'primary' },
}

export const SecondarySolid: Story = {
  args: { variant: 'solid', color: 'secondary' },
}

export const DangerSolid: Story = {
  args: { variant: 'solid', color: 'danger' },
}
