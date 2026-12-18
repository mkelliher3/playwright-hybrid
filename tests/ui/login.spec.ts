import { test, expect } from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'
import { PlaywrightBlocker } from '@ghostery/adblocker-playwright';

test.describe('Login', () => {
    test.beforeEach(async ({ page }) => {
        const blocker = await PlaywrightBlocker.fromPrebuiltAdsAndTracking(fetch);
        await blocker.enableBlockingInPage(page);
    });

    test('shows the login form', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await expect(loginPage.heading).toBeVisible();
        await expect(loginPage.emailInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
    });

    test('logs in with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await loginPage.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);

        await expect(page.getByText('Logged in as')).toBeVisible();
    });
});