// eslint.shared.js
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

// 共享配置（所有项目通用部分）
export const sharedConfig = {
  extends: [
    js.configs.recommended,
    tseslint.configs.recommended,
    reactHooks.configs.flat.recommended,
    reactRefresh.configs.vite,
  ],
  languageOptions: {
    ecmaVersion: 2020,
    globals: globals.browser,
    parserOptions: {
      // 针对 monorepo 多 tsconfig 的场景（复用之前解决的问题）
      tsconfigRootDir: process.cwd(), // 根目录执行时为 monorepo 根目录
      project: ['./apps/*/tsconfig.json', './packages/*/tsconfig.json'], // 匹配所有子项目的 tsconfig
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
  // 通用规则（所有项目共用的规则）
  rules: {
    'no-console': 'warn',
    '@typescript-eslint/no-explicit-any': 'warn',
    // ...其他通用规则
  },
}