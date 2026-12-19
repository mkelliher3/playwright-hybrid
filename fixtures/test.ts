import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PlaywrightBlocker } from '@ghostery/adblocker-playwright';

type TestFixtures = {
    loginPage: LoginPage;
    authenticatedPage: Page;
    page: Page;
};

type WorkerFixtures = {
    blocker: PlaywrightBlocker;
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
    blocker: [
        async ({ }, use) => {
            const blocker = await PlaywrightBlocker.fromPrebuiltAdsAndTracking(fetch);
            await use(blocker);
        },
        { scope: 'worker' },
    ],

    page: async ({ page, blocker }, use) => {
        await blocker.enableBlockingInPage(page);
        await use(page);
    },

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    authenticatedPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);

        await expect(page.getByText('Logged in as')).toBeVisible();
        await use(page);

        // Teardown runs after the test, even if it fails
        await page.context().clearCookies();
    },
});

export { expect };