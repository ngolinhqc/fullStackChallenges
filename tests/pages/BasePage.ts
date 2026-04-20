import { Locator, Page } from "@playwright/test";
export class BasePage{
    readonly page : Page;
    alertLocator : Locator;
    constructor(page : Page){
        this.page = page;
        this.alertLocator = this.page.locator("strong[class='mr-auto']");
    }
    async navigateToLoginPage(url: string){
        await this.page.goto(url); 
        await this.page.getByRole("link", { name: "Login" }).click();
    }

    async getToastMessage(){
        return await this.alertLocator.textContent();
    }

    async getValidationMessage(locator : Locator) {
        const message = await locator.evaluate(
            (el: HTMLInputElement) => el.validationMessage
        );
        return message;
    }

}