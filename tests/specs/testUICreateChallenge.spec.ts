import { test, expect } from "@playwright/test";
import { BasePage } from "../pages/BasePage";
import { LoginPage } from "../pages/LoginPage";
import { loginData } from "../testdata/loginData";
import { CreateChallenge } from "../pages/CreateChallenge";
import { negativeData, positiveData } from "../testdata/createChallengeData";
import { Navbar } from "../pages/Navbar";
import { ChallengeList } from "../pages/ChallengeList";

let loginPage : LoginPage;
let basePage : BasePage;
let createChallenge : CreateChallenge;
let dataTestValid = positiveData[0].data;
let dataTestInvalid = negativeData[0].data;

let navbar : Navbar;
let challengeList : ChallengeList;

test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
    await basePage.navigateToLoginPage(process.env.URL!);
    loginPage = new LoginPage(page);
    await loginPage.login(loginData.email!, loginData.password!);
    navbar = new Navbar(page);
    navbar.navigateToCreateChallenge();
    expect(await navbar.createChallengeLocator.textContent()).toContain("Create A Challenge");
    createChallenge = new CreateChallenge(page);
    challengeList = new ChallengeList(page);
});

test("Create Challenge with valid data", async () => {
    await createChallenge.createChallenge(dataTestValid);
    expect(await basePage.getToastMessage()).toEqual("Submitted for verification!");
    
});

test("Create Challenge with invalid flag", async () => {
    await createChallenge.createChallenge(dataTestInvalid);
    const invalidMsg = await createChallenge.invalidMsgLocator.textContent();
    console.log("Invalid message:", invalidMsg);
    expect(invalidMsg).toBe("Flag must be in the form CTFlearn{}");
});