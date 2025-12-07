// apps/dt-admin/eslint.config.js
import { sharedConfig } from '../../eslint.shared.js' // 导入根目录的共享配置
import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    // 继承共享配置
    ...sharedConfig,
    // 子项目特有的文件匹配（可选，默认复用共享的 files）
    files: ['**/*.{ts,tsx}'],
    // 子项目特有的规则（如果需要，会覆盖共享配置中的同名规则）
    rules: {
      ...sharedConfig.rules, // 继承通用规则
      // 例如：当前项目允许 any 类型（覆盖共享配置的 warn）
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
])