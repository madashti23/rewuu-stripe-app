import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import workspaces from 'eslint-plugin-workspaces';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import globals from 'globals';
import stripeAppsConfig from '@stripe/extensibility-eslint-plugin';

// The extension generator can add ignores for generated SDK directories.
let stripeGlobsToIgnore: string[] = [];
try {
  const configDir = dirname(fileURLToPath(import.meta.url));
  const pkg = JSON.parse(readFileSync(resolve(configDir, 'package.json'), 'utf8'));
  const globs = pkg?.stripe?.eslintIgnoreGlobs;
  if (Array.isArray(globs)) {
    stripeGlobsToIgnore = globs.filter(
      (g: unknown): g is string => typeof g === 'string'
    );
  }
} catch {
  // package.json not found or unparseable — ignore
}

export default defineConfig([
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...stripeAppsConfig,
  {
    ignores: [
      '.build',
      '**/dist',
      '**/generated',
      '**/node_modules',
      'extensions/**',
      ...stripeGlobsToIgnore,
    ],
  },
  {
    plugins: { workspaces },
    rules: { ...workspaces.configs.recommended.rules },
  },
  {
    name: 'ts-configs',
    files: ['extensions/*/*.config.m?ts', '*.config.m?ts', 'eslint.config.mts'],
    languageOptions: {
      globals: { ...globals.node },
      parserOptions: { projectService: false },
    },
    rules: { '@typescript-eslint/no-unused-vars': 'off' },
  },
  {
    name: 'js-configs',
    files: ['**/*.js', '**/*.mjs'],
    languageOptions: {
      globals: { ...globals.node },
      parserOptions: { projectService: false },
    },
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'no-unused-vars': 'off',
    },
  },
  eslintConfigPrettier,
]);
