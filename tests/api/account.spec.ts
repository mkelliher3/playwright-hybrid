import { test, expect } from '../../fixtures/test';
import { buildUser } from '../../data/users';

test.describe('Account API', () => {
    test('creates an account', async ({ accountApi }) => {
        const user = buildUser();

        const result = await accountApi.createAccount(user);
        expect(result.responseCode).toBe(201);
        expect(result.message).toBe('User created!');

        await accountApi.deleteAccount(user.email, user.password);
    });

    test('verifies valid login', async ({ accountApi, testUser }) => {
        const result = await accountApi.verifyLogin(testUser.email, testUser.password);
        expect(result.responseCode).toBe(200);
        expect(result.message).toBe('User exists!')
    });

    test('rejects a wrong password', async ({ accountApi, testUser }) => {
        const result = await accountApi.verifyLogin(testUser.email, 'wrong-password');
        expect(result.responseCode).toBe(404);
        expect(result.message).toBe('User not found!')
    });
});