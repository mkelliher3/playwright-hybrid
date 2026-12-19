import { APIRequestContext } from "@playwright/test";
import { TestUser } from '../data/users';

export type ApiResult = { responseCode: number; message?: string, [key: string]: unknown };

export class AccountApi {
    constructor(private readonly request: APIRequestContext) { }

    private async parse(response: Awaited<ReturnType<APIRequestContext['get']>>): Promise<ApiResult> {
        return (await response.json()) as ApiResult;
    }

    async createAccount(user: TestUser): Promise<ApiResult> {
        const response = await this.request.post('/api/createAccount', {
            form: {
                name: user.name,
                email: user.email,
                password: user.password,
                title: 'Mr',
                birth_date: '15',
                birth_month: '6',
                birth_year: '1992',
                firstname: user.firstName,
                lastname: user.lastName,
                company: 'Portfolio',
                address1: '123 Test Street',
                address2: 'Suite 4',
                country: 'United States',
                zipcode: '10001',
                state: 'New York',
                city: 'New York',
                mobile_number: '5551234567'
            },
        });
        return this.parse(response);
    };

    async verifyLogin(email: string, password: string): Promise<ApiResult> {
        const response = await this.request.post('/api/verifyLogin', {
            form: { email, password }
        });
        return this.parse(response);
    }

    async deleteAccount(email: string, password: string): Promise<ApiResult> {
        const response = await this.request.delete('/api/deleteAccount', {
            form: { email, password }
        });
        return this.parse(response);
    }
}
