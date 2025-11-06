import type { Meta, StoryObj } from '@storybook/react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/Card/Card'
import { Button } from '@/components/Button/Button'

const meta: Meta<typeof Card> = {
  title: 'Layout/Card',
  component: Card,
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Card>

export const Playground: Story = {
  render: () => (
    <Card className="w-[520px]">
      <CardHeader>
        <h3 className="text-lg font-semibold text-[var(--color-text)]">カードタイトル</h3>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">説明テキスト（任意）</p>
      </CardHeader>
      <CardContent>
        <p className="text-[var(--color-text)]">
          コンテンツ領域。段落やリスト、フォームなどを配置します。
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-end gap-2">
        <Button variant="ghost">キャンセル</Button>
        <Button variant="solid" color="primary">
          保存
        </Button>
      </CardFooter>
    </Card>
  ),
}

export const WithOnlyContent: Story = {
  render: () => (
    <Card className="w-[420px]">
      <CardContent>単体のコンテンツだけでもカードとして使えます。</CardContent>
    </Card>
  ),
}

export const GridOfCards: Story = {
  render: () => (
    <div className="grid w-[820px] grid-cols-1 gap-4 md:grid-cols-2">
      {[1, 2, 3, 4].map((i) => (
        <Card key={i}>
          <CardHeader>
            <div className="text-base font-medium text-[var(--color-text)]">カード {i}</div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-[var(--color-text-muted)]">
              サマリテキストです。もう少し長い説明が入ることもあります。
            </p>
          </CardContent>
          <CardFooter className="flex items-center justify-end">
            <Button size="sm" variant="outline">
              詳細
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  ),
}
