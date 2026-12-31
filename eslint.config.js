import js from '@eslint/js'
import ts from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'

export default ts.config(
  js.configs.recommended
, ...ts.configs.recommended
, {
    plugins: {
      reactHooks
    }
  , rules: {
      '@typescript-eslint/no-unused-vars': 'off'
    , '@typescript-eslint/ban-ts-comment': 'off'
    }
  }
)
