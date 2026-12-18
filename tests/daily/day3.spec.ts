// import { test, expect } from '@playwright/test';

// test.describe('Login page', async () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto('/login');
//         await page.getByRole('button', { name: 'Consent' }).click();
//     });

//     test('shows the login form', async ({ page }) => {
//         await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();

//         await expect(page.getByPlaceholder('Email Address')).toBeVisible();
//         await expect(page.getByPlaceholder('Password')).toBeVisible();
//     });
// });