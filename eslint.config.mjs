// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import prettier from 'eslint-config-prettier'

export default withNuxt(
  {
    ignores: [
      '.nuxt/**',
      '.output/**',
      'dist/**',
      'coverage/**',
      'storybook-static/**',
      'playwright-report/**',
      'test-results/**',
      'blob-report/**',
      'node_modules/**',
      'scripts/**',
    ],
  },
  {
    rules: {
      // Formatting is owned by Prettier
      'vue/first-attribute-linebreak': 'off',
      'vue/html-indent': 'off',
      'vue/max-attributes-per-line': 'off',
      'vue/html-closing-bracket-newline': 'off',
      'vue/require-default-prop': 'off',
      // Baseline: intentional map cleanup / Rollup typings / assignment patterns
      '@typescript-eslint/no-dynamic-delete': 'off',
      '@typescript-eslint/no-invalid-void-type': 'off',
      'no-useless-assignment': 'off',
      'no-useless-escape': 'off',
    },
  },
  {
    files: ['**/*.vue'],
    rules: {
      // typescript-eslint does not see template usages reliably with Nuxt SFCs
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
  prettier,
)
