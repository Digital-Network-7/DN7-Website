import js from '@eslint/js'
import globals from 'globals'
export default [
  { ignores: ['node_modules', 'dist', 'test-results', 'playwright-report', 'assets'] },
  js.configs.recommended,
  { files: ['**/*.mjs', '*.js'], languageOptions: { globals: globals.node } },
  { files: ['src/**/*.js'], languageOptions: { globals: globals.browser } },
]
