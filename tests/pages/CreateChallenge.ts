import { Locator, Page, expect } from "@playwright/test";

export class CreateChallenge{
    readonly page : Page;
    eventLocator : Locator;
    titleLocator : Locator;
    flagLocator : Locator;
    desLocator : Locator;
    chooseFileLocator : Locator;
    categoryLocator : Locator;
    pointsLocator : Locator;
    howToSolveLocator : Locator;
    btnSubmitLocator : Locator;
    invalidMsgLocator : Locator;
    constructor(page : Page){
        this.page = page;
        this.eventLocator = this.page.locator("#event_id");
        this.titleLocator = this.page.locator("#title");
        this.flagLocator = this.page.locator("#flag");
        this.desLocator = this.page.locator("#flask-pagedown-description");
        this.chooseFileLocator = this.page.locator("#file-upload");
        this.categoryLocator = this.page.locator("#category");
        this.pointsLocator = this.page.locator("#points");
        this.howToSolveLocator = this.page.locator("#howtosolve");
        this.btnSubmitLocator = this.page.locator(".btn-success");
        this.invalidMsgLocator = this.page.locator(".invalid-feedback");
    }  

    async createChallenge(data: {
            // event: string,
            title: string,
            flag: string,
            description: string,
            category: string,
            points: string,
            howToSolve: string,
        }){
        // await this.eventLocator.selectOption({ label: data.event });
        await this.titleLocator.fill(data.title);
        await this.flagLocator.fill(data.flag);
        await this.desLocator.fill(data.description);
        // await this.chooseFileLocator.setInputFiles(filePath);
        await this.categoryLocator.selectOption({ label: data.category });
        await this.pointsLocator.selectOption({ label: data.points });
        await this.howToSolveLocator.fill(data.howToSolve);
        await this.btnSubmitLocator.click();
        
    }




    
    
}