import { test, expect } from '../src/fixtures/pageFixture';
import { readExcelSheetwise } from '../src/utilities/excelFileReading';

test.beforeEach(async ({ loginPage, page, inventoryPage, cartPage }) => {
    let tst = readExcelSheetwise("LoginPage")
    await loginPage.doLogin(process.env.APPUSERNAME!, process.env.APPPASSWORD!);
    await page.waitForTimeout(500);
    let productName = readExcelSheetwise("Inventory")
    await inventoryPage.addProductToCart(productName[0].productname1)
    await cartPage.gotoCartPage();
    await cartPage.gotoCheckoutPage()
})

test(`contnue checkout`, async ({ checkoutPage, page }) => {
    let userDetails = readExcelSheetwise("UserData")
    let fname: string = userDetails[0].fname;
    let lname: string = userDetails[0].lname;
    let postalCode: string = String(userDetails[0].postalcode);

    await checkoutPage.fillUserDetails(fname, lname, postalCode);
    await checkoutPage.waitUtil();
    await checkoutPage.continueCheckout();
    await expect(page).toHaveURL(/checkout-step-two/);
})

test(`validate error message`, async({checkoutPage})=>{
        await checkoutPage.continueCheckout();
        let error= await checkoutPage.verifyError();
        console.log(error);
        await expect(error).toContain("Error: First Name is required")
})