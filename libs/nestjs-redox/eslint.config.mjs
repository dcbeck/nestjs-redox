import jsoncEslintParser from 'jsonc-eslint-parser';
import baseConfig from '../../eslint.base.config.mjs';

export default [
  ...baseConfig,
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    // Override or add rules here
    rules: {},
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    // Override or add rules here
    rules: {},
  },
  {
    files: ['**/*.js', '**/*.jsx'],
    // Override or add rules here
    rules: {},
  },
  {
    files: ['**/*.json'],
    rules: {
      // Standalone mode reads the optional Redoc bundle from disk.
      '@nx/dependency-checks': ['error', { ignoredDependencies: ['redoc'] }],
    },
    languageOptions: {
      parser: jsoncEslintParser,
    },
  },
];
