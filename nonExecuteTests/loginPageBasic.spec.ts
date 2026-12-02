import { LoginPage } from '../src/pages/LoginPage';
import { test, expect } from '@playwright/test';

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
});
test('validate url', async ({ page }) => {
    let appUrl = await loginPage.getAppUrl();
    expect(appUrl).toBe('https://www.saucedemo.com/');
});

test('validate title', async ({ page }) => {
    let appTitle = await loginPage.getAppTitle();
    expect(appTitle).toBe('Swag Labs');
})

test(`login functionality`, async ({ page }) => {
    await loginPage.fillUserName('standard_user');
    await loginPage.fillPassword('secret_sauce');
    await loginPage.clickLoginButton();
    expect(page).toHaveURL(/inventory/);
})