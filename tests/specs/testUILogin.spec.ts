import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { BasePage } from "../pages/BasePage";
import { loginData } from "../testdata/loginData";

let loginPage : LoginPage;
let basePage : BasePage;
test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
    await basePage.navigateToLoginPage(process.env.URL!);
    loginPage = new LoginPage(page);
});

test('Login successfully with valid information', async () => {
    await loginPage.login(loginData.email!, loginData.password!);
    expect(await basePage.getToastMessage()).toEqual("Successfully logged in");
})

test('Login with empty email', async () => {
    await loginPage.login("", loginData.password!);
    expect(await basePage.getValidationMessage(loginPage.emailLocator)).toBe('Please fill out this field.');
});

test('Login with empty password', async () => {
    await loginPage.login(loginData.email!, "");
    expect(await basePage.getValidationMessage(loginPage.passwordLocator)).toBe('Please fill out this field.');
});