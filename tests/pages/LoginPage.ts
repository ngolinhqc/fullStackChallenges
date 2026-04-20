import { Page, expect, Locator } from "@playwright/test";
export class LoginPage {
    readonly page: Page;
    emailLocator: Locator;
    passwordLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailLocator = this.page.locator("#identifier");
        this.passwordLocator = this.page.locator("#password");
    }

    async login(email: string, password: string) {
        await this.emailLocator.fill(email);
        await this.passwordLocator.fill(password);
        await this.page.locator("button[type='submit']").click();
    }

    

}