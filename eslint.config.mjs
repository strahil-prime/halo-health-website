import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  globalIgnores([
    'node_modules/**',
    '.next/**',
    'out/**',
    'next-env.d.ts',
    'cards/**',
    'teasers/**',
  ]),
  ...nextVitals,
  ...nextTs,
  prettier,
]);
