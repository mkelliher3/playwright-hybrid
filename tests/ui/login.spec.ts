import { test, expect } from '../../fixtures/test';

test.describe('Login', () => {
    test('shows the login form', async ({ loginPage }) => {
        await loginPage.goto();

        await expect(loginPage.heading).toBeVisible();
        await expect(loginPage.emailInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
    });

    test('reaches the authenticated state', async ({ authenticatedPage }) => {
        await expect(authenticatedPage.getByText('Logged in as')).toBeVisible();
    });
});