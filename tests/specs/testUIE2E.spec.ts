import { test, expect, Page } from "@playwright/test";
import { BasePage } from "../pages/BasePage";
import { Navbar } from "../pages/Navbar";
import { CreateChallenge } from "../pages/CreateChallenge";
import { positiveData } from "../testdata/createChallengeData";
import { LoginPage } from "../pages/LoginPage";
import { loginData } from "../testdata/loginData";
import { ChallengePage } from "../pages/ChallengePage";
import { ChallengeList } from "../pages/ChallengeList";

let dataTest = positiveData[0].data;

test("Create Challenge with valid data", async ({ page }) => {
    const basePage = new BasePage(page);
    await basePage.navigateToLoginPage(process.env.URL!);

    const challengePage = new ChallengePage(page);

    const loginPage = new LoginPage(page);    
    await loginPage.login(loginData.email!, loginData.password!);

    const navbar = new Navbar(page);
    await navbar.navigateToCreateChallenge();
    expect(await navbar.createChallengeLocator.textContent()).toContain("Create A Challenge");
    const createChallenge = new CreateChallenge(page);    
    
    await createChallenge.createChallenge(dataTest);
    const challengeTitleActual = await challengePage.getChallengeTitle();
    const challengeTitleExpected = dataTest.title;
    expect(challengeTitleActual?.trim()).toBe(challengeTitleExpected);    

    await navbar.navigateToMyChallenges();
    expect(await navbar.MyChallengesLocator.textContent()).toContain("Challenges by");
    const challengeList = new ChallengeList(page);
    const firstChallengeTitle = await challengeList.getChallengeTitle(0);

    expect(firstChallengeTitle?.trim()).toBe(challengeTitleExpected);

    await navbar.logOut();
    expect(await basePage.getToastMessage()).toEqual("Successfully logged out");
    // Add assertions to verify successful challenge creation
});