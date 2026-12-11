import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite-plus';

const generatedPaths = ['**/dist/**', '**/coverage/**'];

// https://viteplus.dev/config/
export default defineConfig({
  base: '/agentic-cv/',
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [tailwindcss(), react()],
  fmt: {
    printWidth: 120,
    tabWidth: 2,
    useTabs: false,
    semi: true,
    singleQuote: true,
    jsxSingleQuote: false,
    trailingComma: 'es5',
    bracketSpacing: true,
    bracketSameLine: false,
    arrowParens: 'always',
    endOfLine: 'lf',
    sortImports: {},
    sortTailwindcss: {
      stylesheet: './src/index.css',
      functions: ['clsx', 'cn', 'cva'],
    },
    ignorePatterns: ['**/*.yml', '**/*.yaml', 'pnpm-lock.yaml', '.claude/**', ...generatedPaths],
  },
  staged: {
    '*': 'vp check --fix',
    '.github/**/*.{yml,yaml}': 'scripts/lint-actions.sh',
  },
  lint: {
    ignorePatterns: [...generatedPaths, '.claude/**'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    plugins: ['typescript', 'import', 'unicorn'],
    categories: {
      correctness: 'error',
      suspicious: 'error',
      perf: 'error',
    },
    rules: {
      'typescript/ban-ts-comment': 'error',
      'typescript/consistent-type-imports': 'error',
      'typescript/method-signature-style': ['error', 'property'],
      'typescript/no-inferrable-types': 'error',
      'typescript/no-namespace': 'error',
      'typescript/no-unsafe-function-type': 'error',
      'typescript/prefer-for-of': 'error',
      'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
      'import/first': 'error',
      'import/newline-after-import': 'error',
      'import/no-commonjs': 'error',
      'import/no-duplicates': 'error',
      'import/no-default-export': 'error',
      // Stylesheets are imported for their side effects
      'import/no-unassigned-import': ['error', { allow: ['**/*.css'] }],
      'no-case-declarations': 'error',
      'no-fallthrough': 'error',
      'no-regex-spaces': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'unicorn/prefer-node-protocol': 'error',

      'typescript/no-unsafe-type-assertion': 'off',
      'no-await-in-loop': 'off',
      'no-underscore-dangle': 'off',
      'unicorn/prefer-set-has': 'off',
    },
    overrides: [
      {
        // Tools that load config files expect a default export.
        files: ['**/*.config.{ts,mts,js,mjs}'],
        rules: {
          'import/no-default-export': 'off',
        },
      },
      {
        files: ['src/**/*.{ts,tsx}'],
        plugins: ['react', 'jsx-a11y'],
        env: { browser: true },
        rules: {
          'react/react-in-jsx-scope': 'off',
          // Replaces eslint-plugin-react-hooks and eslint-plugin-react-refresh
          'react/rules-of-hooks': 'error',
          'react/exhaustive-deps': 'warn',
          'react/only-export-components': ['error', { allowConstantExport: true }],
          'react/no-array-index-key': 'warn',
        },
      },
    ],
  },
});
