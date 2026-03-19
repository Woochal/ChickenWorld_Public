import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';

export default [
  // 무시할 파일/폴더
  {
    ignores: ['dist/**', 'node_modules/**', 'build/**'],
  },

  // 기본 JavaScript 규칙
  js.configs.recommended,

  // React 프로젝트 설정
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.es2022,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      react: react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      prettier: prettier,
    },
    rules: {
      // React Hooks 규칙
      ...reactHooks.configs.recommended.rules,

      // React Refresh 규칙
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // Prettier 연동
      'prettier/prettier': 'warn',

      // 일반 규칙
      'no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      'no-console': ['warn', { allow: ['warn', 'error'] }],

      // JSX 규칙
      'react/jsx-uses-vars': 'error',

      // 코드 품질
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'warn',
    },
  },
];
