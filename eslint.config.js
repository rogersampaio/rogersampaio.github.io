import js from '@eslint/js'
import tseslint from 'typescript-eslint'

export default [
  { ignores: ['dist/', '.ssr/', 'public/'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
]
