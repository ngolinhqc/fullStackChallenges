import { Page, expect, Locator } from "@playwright/test";
export class Navbar{
    readonly page : Page;
    createChallengeLocator : Locator;
    MyChallengesLocator : Locator;
    constructor(page : Page){
        this.page = page;
        this.createChallengeLocator = this.page.locator("div[class='card-header'] span");
        this.MyChallengesLocator = this.page.locator("h1[class='font-primary']");
    }

    async navigateToCreateChallenge(){
        await this.page.locator(".dropdown-toggle").click();
        await this.page.getByRole("link", { name: "Create Challenge" }).click();
        await expect(this.createChallengeLocator).toHaveText("Create A Challenge");
    }

    async navigateToMyChallenges(){
        await this.page.locator(".dropdown-toggle").click();
        await this.page.getByRole("link", { name: "My Challenges" }).click();
    }

    async logOut(){
        await this.page.locator("img[alt='avatar']").click();
        await this.page.getByRole("link", { name: "Logout" }).click();
    }

}