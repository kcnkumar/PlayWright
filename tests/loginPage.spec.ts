import { test, expect } from '../src/fixtures/pageFixture'
import { readExcelSheetwise } from '../src/utilities/excelDdt';

test(`test for login page with fixture`, async ({ loginPage, page }) => {
    await loginPage.doLogin(process.env.APPUSERNAME!, process.env.APPPASSWORD!);
    expect(page).toHaveURL(/inventory/);
});

test(`validate url with fixture`, async ({ loginPage }) => {
    let appUrl = await loginPage.getPageUrl();
    expect(appUrl).toBe('https://www.saucedemo.com/');

});
test('validate title with fixture', async ({ loginPage }) => {
    let pageTitle = await loginPage.getPageTitle();
    expect(pageTitle).toBe('Swag Labs');
})

test(`validate blank user name scenario`, async ({ loginPage }) => {
    await loginPage.doLogin("", "");
    let message = await loginPage.validateBlankUser();
    expect(message).toBe("Epic sadface: Username is required");
})

let dataSet = readExcelSheetwise("DataDrivenTest");
for (let data of dataSet) {
    test(`negative scenario' for login test with DDT ${data.username} `, async ({ loginPage }) => {
        await loginPage.doLogin(data.username, data.password);
        let message = await loginPage.validateBlankUser();
        // expect(message).toContain("Epic sadface:");
        expect(message).toBeTruthy();
        console.log(`the error message is ${message}`);
    })
}