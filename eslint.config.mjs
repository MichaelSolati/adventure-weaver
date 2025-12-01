import {FlatCompat} from '@eslint/eslintrc';
import js from '@eslint/js';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import {dirname} from 'path';
import tseslint from 'typescript-eslint';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
});

const config = [
  // Base recommended configs
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // Try to use GTS with compatibility layer, but filter out problematic rules
  ...compat.extends('./node_modules/gts/').map(config => ({
    ...config,
    rules: {
      ...config.rules,
      // Disable all eslint-plugin-n rules that don't work with ESLint 9
      ...Object.keys(config.rules || {})
        .filter(rule => rule.startsWith('n/'))
        .reduce((acc, rule) => ({...acc, [rule]: 'off'}), {}),
    },
  })),

  // Convert Next.js configs using FlatCompat
  ...compat.extends('next/core-web-vitals'),
  ...compat.extends('next/typescript'),

  {
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
    },
  },

  // Ignore patterns
  {
    ignores: ['.next/', 'node_modules/'],
  },
];
export default config;
