import { test, expect } from '../src/fixtures/pageFixture'
import { readExcelSheetwise } from '../src/utilities/excelFileReading';


test.beforeEach(async ({ loginPage, page, inventoryPage }) => {
    let tst = readExcelSheetwise("LoginPage")
    await loginPage.doLogin(process.env.APPUSERNAME!, process.env.APPPASSWORD!);
    await page.waitForTimeout(500);
    let productName = readExcelSheetwise("Inventory")
    await inventoryPage.addProductToCart(productName[0].productname1)
})

test(`goto cart page `, async ({ cartPage }) => {
    await cartPage.gotoCartPage();
})
test(`get product details from cart`, async ({ cartPage }) => {
    await cartPage.gotoCartPage();
    let productList = await cartPage.getProductDetails();
    expect(productList.length).toBeGreaterThan(0);
    console.log(productList.length);
})

test(`remove product`, async ({ cartPage }) => {
    await cartPage.gotoCartPage();
    await cartPage.removeProduct();
    let productList = await cartPage.getProductDetails();
    expect(productList.length).toBe(0);
    console.log(productList.length);
})

test(`add one more product`, async ({ cartPage, inventoryPage }) => {
    await cartPage.gotoCartPage();
    await cartPage.doContinueShopping();
    // await cartPage.waitUtil();
    let productName = readExcelSheetwise("Inventory")
    await inventoryPage.addProductToCart(productName[0].productname2)
    await cartPage.gotoCartPage();
    let productList = await cartPage.getProductDetails();
    expect(productList.length).toBeGreaterThan(0);
    console.log(productList.length);
})

test(`test for checkout page`, async ({ cartPage, page }) => {
    await cartPage.gotoCartPage();
    await cartPage.gotoCheckoutPage()
    await expect(page).toHaveURL(/checkout/);
    console.log(`user navigated to cart page`);

})