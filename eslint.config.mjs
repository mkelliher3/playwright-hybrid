import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright'

export default defineConfig(
    {
        ignores: ['node_modules/**', 'playwright-report/**', 'test-results/**'],
    },
    {
        files: ['**/*.{js,ts}'],
        extends: [js.configs.recommended, tseslint.configs.recommended],
    },
    {
        files: ['tests/**'],
        extends: [playwright.configs['flat/recommended']],
        rules: {
            'playwright/prefer-native-locators': 'warn',
            'playwright/no-nth-methods': 'warn',
            'playwright/max-expects': ['warn', { max: 5 }],
            'playwright/no-skipped-test': 'off',
        },
    },
);