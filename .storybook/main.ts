import type { StorybookConfig } from '@storybook/react-vite'
import tsconfigPaths from 'vite-tsconfig-paths'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  async viteFinal(config) {
    // ✅ tsconfig の paths 解決を有効化
    config.plugins?.push(tsconfigPaths())

    // esbuild で JSX を自動的に変換するように設定
    config.esbuild = {
      ...(config.esbuild || {}),
      jsx: 'automatic',
    }

    return config
  },
}

export default config
