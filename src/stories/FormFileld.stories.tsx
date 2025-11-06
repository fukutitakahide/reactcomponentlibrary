import type { Meta, StoryObj } from '@storybook/react'
import { useState, type FormEvent, type ChangeEvent } from 'react'
import { FormField } from '@/components/FormField/FormField'
import { Input } from '@/components/Input/Input'
import { Textarea } from '@/components/Textarea/Textarea'
import { Select } from '@/components/Select/Select'
import { Checkbox } from '@/components/Checkbox/Checkbox'
import { Switch } from '@/components/Switch/Switch'
import { Button } from '@/components/Button/Button'

const meta: Meta<typeof FormField> = {
  title: 'FormFields/FormField',
  component: FormField,
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FormField>

/**
 * 実務寄り：2カラム + インラインラベル + アクション行
 * - モバイル：1カラム（縦積み）
 * - md以上：2カラム（基本横並び）
 * - 必須/エラー/補助文の出し方を統一
 */
export const RealWorldForm: Story = {
  render: () => {
    const [values, setValues] = useState({
      lastName: '',
      firstName: '',
      email: '',
      phone: '',
      country: '',
      zip: '',
      address: '',
      bio: '',
      agree: false,
      newsletter: true,
    })
    const [errors, setErrors] = useState<{ [k: string]: string | undefined }>({})

    const set = (k: keyof typeof values) => (v: string | boolean) =>
      setValues((s) => ({ ...s, [k]: v as any }))

    const onSubmit = (e: FormEvent) => {
      e.preventDefault()
      // 超簡易バリデーション例
      const next: typeof errors = {}
      if (!values.lastName) next.lastName = '姓は必須です'
      if (!values.firstName) next.firstName = '名は必須です'
      if (!values.email) next.email = 'メールは必須です'
      if (!values.country) next.country = '国を選択してください'
      setErrors(next)
      if (Object.keys(next).length === 0) {
        // eslint-disable-next-line no-alert
        alert(JSON.stringify(values, null, 2))
      }
    }

    const onReset = () => {
      setValues({
        lastName: '',
        firstName: '',
        email: '',
        phone: '',
        country: '',
        zip: '',
        address: '',
        bio: '',
        agree: false,
        newsletter: true,
      })
      setErrors({})
    }

    return (
      <form onSubmit={onSubmit} onReset={onReset}>
        <div className="w-[820px] max-w-[92vw] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg)] p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-[var(--color-text)]">アカウント情報</h2>

          {/* 2カラムグリッド（モバイルは1カラム） */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="姓" required error={errors.lastName} layout="inline" labelWidth={120}>
              <Input
                placeholder="山田"
                value={values.lastName}
                onChange={(e: ChangeEvent<HTMLInputElement>) => set('lastName')(e.target.value)}
              />
            </FormField>

            <FormField
              label="名"
              required
              error={errors.firstName}
              layout="inline"
              labelWidth={120}
            >
              <Input
                placeholder="太郎"
                value={values.firstName}
                onChange={(e: ChangeEvent<HTMLInputElement>) => set('firstName')(e.target.value)}
              />
            </FormField>

            <FormField
              label="メール"
              required
              helper="連絡の取れるアドレスを入力してください"
              error={errors.email}
              layout="inline"
              labelWidth={120}
            >
              <Input
                type="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => set('email')(e.target.value)}
              />
            </FormField>

            <FormField label="電話番号" layout="inline" labelWidth={120} helper="ハイフンなし">
              <Input
                placeholder="09012345678"
                value={values.phone}
                onChange={(e: ChangeEvent<HTMLInputElement>) => set('phone')(e.target.value)}
              />
            </FormField>

            <FormField label="国" required error={errors.country} layout="inline" labelWidth={120}>
              <Select
                value={values.country}
                onChange={(e) => set('country')(e.target.value)}
                options={[
                  { label: '選択してください', value: '' },
                  { label: '日本', value: 'jp' },
                  { label: 'アメリカ', value: 'us' },
                  { label: 'イギリス', value: 'gb' },
                ]}
              />
            </FormField>

            <FormField label="郵便番号" layout="inline" labelWidth={120}>
              <Input
                placeholder="1000001"
                value={values.zip}
                onChange={(e: ChangeEvent<HTMLInputElement>) => set('zip')(e.target.value)}
              />
            </FormField>

            {/* 横幅を広く使いたいフィールドは col-span-2 */}
            <FormField label="住所" layout="inline" labelWidth={120} className="md:col-span-2">
              <Input
                placeholder="東京都千代田区千代田1-1"
                value={values.address}
                onChange={(e: ChangeEvent<HTMLInputElement>) => set('address')(e.target.value)}
              />
            </FormField>

            <FormField
              label="自己紹介"
              layout="inline"
              labelWidth={120}
              className="md:col-span-2"
              helper="200文字以内"
            >
              <Textarea rows={4} value={values.bio} onChange={(e) => set('bio')(e.target.value)} />
            </FormField>
          </div>

          {/* セクション2 */}
          <h3 className="mt-8 mb-4 text-base font-semibold text-[var(--color-text)]">通知・同意</h3>
          <div className="grid grid-cols-1 gap-4">
            <FormField
              label="メール通知"
              layout="inline"
              labelWidth={120}
              helper="重要なお知らせを受け取ります"
            >
              <Switch
                label="受け取る"
                checked={values.newsletter}
                onChange={(e) => set('newsletter')(e.target.checked)}
              />
            </FormField>

            <FormField label="利用規約" layout="inline" labelWidth={120} error={errors.agree}>
              <Checkbox
                label="規約に同意する"
                checked={values.agree}
                onChange={(e) => set('agree')(e.target.checked)}
              />
            </FormField>
          </div>

          {/* アクション行 */}
          <div className="mt-8 flex items-center justify-end gap-3">
            <Button variant="ghost" type="reset" color="secondary">
              リセット
            </Button>
            <Button variant="solid" color="primary" type="submit">
              保存する
            </Button>
          </div>
        </div>
      </form>
    )
  },
}
