import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly form: Locator;
    readonly heading: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.form = page.locator('.login-form');
        this.heading = this.form.getByRole('heading', { name: 'Login to your account' });
        this.emailInput = this.form.getByPlaceholder('Email Address');
        this.passwordInput = this.form.getByPlaceholder('Password');
        this.loginButton = this.form.getByRole('button', { name: 'Login' });
    }

    async goto() { await this.page.goto('/login'); }

    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    //NB, the form locator is a key detail. The login page has two email inputs on that page, both with the same placeholder. 
    //Scoping to .login-form prevents a strict-mode violation and keeps the page object honest.

    async goToSignup() {
        await this.page.getByRole('link', { name: 'Signup / Login' }).click();
        return this;
    }
}