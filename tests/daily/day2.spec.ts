// import { test, expect } from '@playwright/test';

// test.describe('Login page', async () => {
//     test.beforeEach(async ({ page }) => { await page.goto('/login'); });

//     test('shows the login form', async ({ page }) => {
//         await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
//         await expect(page.locator('[data-qa="login-email"]')).toBeVisible();
//     });

// });

// test.describe('Click Signup / Login link', async () => {
//     test.beforeEach(async ({ page }) => { await page.goto('/'); });

//     test('navigates to the login page', async ({ page }) => {
//         // Close the cookie pop up
//         const cookieButton = page.getByRole('button', { name: 'Consent' });

//         if (await cookieButton.isVisible().catch(() => false)) {
//             await cookieButton.click();
//         }

//         // Click the Signup / Login link
//         await page.getByRole('link', { name: 'Signup / Login' }).click();
//         await expect(page).toHaveURL(/.*login/);
//     });
// });