import js from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: ['dist/**', 'docs-dist/**', 'node_modules/**', 'coverage/**'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx,vue}', 'tests/**/*.{ts,tsx}', 'docs/**/*.vue'],
    extends: [...pluginVue.configs['flat/recommended']],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: ['.vue'],
      },
    },
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
  {
    files: ['**/*.{ts,tsx,vue}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    files: ['{src,docs,tests}/**/*.{ts,tsx,vue}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^\\.',
              message:
                'Use an alias (@/, @docs/, @test/, @openspec/ or @nono/ui) instead of a relative path.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.{ts,tsx,vue}'],
    ignores: ['src/**/index.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^\\.',
              message:
                'Use an alias (@/, @docs/, @test/, @openspec/ or @nono/ui) instead of a relative path.',
            },
            {
              regex: '^@/(composables|components(/(?!constants$)[^/]+)?)$',
              message: 'Import from the module file, not from its index barrel.',
            },
          ],
        },
      ],
    },
  },
  eslintConfigPrettier,
)
