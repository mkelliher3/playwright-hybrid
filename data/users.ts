import { faker } from '@faker-js/faker';

export type TestUser = {
    name: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
};

export function buildUser(): TestUser {
    return {
        name: 'QA Tester',
        email: `qa.${Date.now()}.${faker.string.alphanumeric(6)}@example.com`,
        password: 'Str0ng-Test-Pass!42',
        firstName: 'QA',
        lastName: 'Tester'
    };
};