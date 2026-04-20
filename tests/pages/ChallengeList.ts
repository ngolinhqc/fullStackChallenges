import { Page } from "@playwright/test";
export class ChallengeList {
    readonly page : Page;
    constructor(page : Page){
        this.page = page;
    }

    async getChallengeTitle(i : number){
        return await this.page.locator(".card-header span").nth(i).textContent();
    }
}