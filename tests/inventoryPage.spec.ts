import { test, expect } from '../src/fixtures/pageFixture';
import { readExcelSheetwise } from '../src/utilities/excelFileReading';

test.beforeEach(async ({ loginPage, page }) => {
    let tst = readExcelSheetwise("LoginPage")
    await loginPage.doLogin(process.env.APPUSERNAME!, process.env.APPPASSWORD!);
    await page.waitForTimeout(1000);
})

test(`verify products with fixture`, async ({ inventoryPage }) => {
    let count = await inventoryPage.getProductCount()
    expect(count).toBeGreaterThan(0);
});

test(`get the product details with fixture`, async ({ inventoryPage }) => {
    let allProducts = await inventoryPage.getPRoductDetails()
    console.log(`products count ${allProducts.length} and innertext  => ${allProducts}`);

})
test(`Add product to cart with fixture`, async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart('Sauce Labs Onesie')
    let count = await inventoryPage.getCart();
    expect(Number(count)).toBeGreaterThan(0);
})


test(`validate footer elements with fixture`, async ({ inventoryPage }) => {
    let footerElCount = (await inventoryPage.getFooterDetails()).length;
    console.log(` the total footer elements are => ${footerElCount}`);
    expect(footerElCount).toBeGreaterThan(0);
})

test.skip(`check excel reading`, async ({ }) => {
    let tst = readExcelSheetwise("LoginPage")
    console.log(tst[1].username);
})