import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AccountApi } from '../api/AccountApi';
import { buildUser, TestUser } from '../data/users';
import { PlaywrightBlocker } from '@ghostery/adblocker-playwright';

type TestFixtures = {
    loginPage: LoginPage;
    authenticatedPage: Page;
    page: Page;
    accountApi: AccountApi;
    testUser: TestUser;
};

type WorkerFixtures = {
    blocker: PlaywrightBlocker;
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
    blocker: [
        // eslint-disable-next-line no-empty-pattern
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
        await use(new LoginPage(page));
    },

    accountApi: async ({ request }, use) => {
        await use(new AccountApi(request));
    },

    testUser: async ({ accountApi }, use) => {
        const user = buildUser();
        const created = await accountApi.createAccount(user);
        if (created.responseCode !== 201) {
            throw new Error(`Setup failed: ${created.message}`);
        }

        await use(user);

        await accountApi.deleteAccount(user.email, user.password);
    },

    authenticatedPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);

        await expect(page.getByText('Logged in as')).toBeVisible();
        await use(page);

        // Teardown runs after the test, even if it fails
        await page.context().clearCookies();
    }
});

export { expect };