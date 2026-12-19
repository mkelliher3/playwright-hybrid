import { test, expect } from '../../fixtures/test';

test.describe('Hybrid: API setup, UI verification', () => {
    test('user created via API can log in through the UI', { tag: '@hybrid' }, async ({ page, loginPage, testUser }) => {
        await loginPage.goto();
        await loginPage.login(testUser.email, testUser.password);

        await expect(page.getByText(`Logged in as ${testUser.name}`)).toBeVisible();
    });

    test('wrong password shows an error', { tag: '@hybrid' }, async ({ loginPage, testUser }) => {
        await loginPage.goto();
        await loginPage.login(testUser.email, 'wrong-password');

        await expect(loginPage.form.getByText('Your email or password is incorrect!')).toBeVisible();
    })

    test('deleted user can no longer log in', { tag: '@hybrid' }, async ({ accountApi, testUser }) => {
        await accountApi.deleteAccount(testUser.email, testUser.password);

        const results = await accountApi.verifyLogin(testUser.email, testUser.password);
        expect(results.responseCode).toBe(404);
    })
})