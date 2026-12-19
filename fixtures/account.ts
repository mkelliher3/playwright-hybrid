// import { APIRequestContext } from '@playwright/test';
// import { buildUser } from '../data/users';
// import { createAccount, deleteAccount } from '../api/AccountApi';

// type UserFixtures = {
//     testUser: { email: string, password: string };
// };

// export const test = base.extend<Fixtures & UserFixtures>({
//     testUser: async ({ request }, use) => {
//         const user = buildUser();
//         await createAccount(request, user);

//         await use(user);

//         await deleteAccount(request, user);
//     },
// });