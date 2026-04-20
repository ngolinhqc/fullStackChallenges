import { Locator, Page } from "@playwright/test";
export class ChallengePage {
    readonly page : Page;
    challengeTitleLocator : Locator;
    constructor(page : Page){
        this.page = page;
        this.challengeTitleLocator = this.page.locator("#title-display");
    }   

    async getChallengeTitle(){
        return await this.challengeTitleLocator.textContent();
    }
}