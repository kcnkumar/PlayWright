import { test, expect } from '@playwright/test';
import { InventoryPage } from '../src/pages/inventoryPage'
import { LoginPage } from '../src/pages/LoginPage'

let loginPage: LoginPage;
let inventoryPage: InventoryPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.doLogin("standard_user", "secret_sauce");
    inventoryPage = new InventoryPage(page);
})

test(`test to get total products`, async ({ }) => {
    const totalProducts = await inventoryPage.getProductCount();
    console.log(` the total products are => ${totalProducts}`);
    await expect(totalProducts).toBeGreaterThan(1);
});

test(`add item to cart`, async ({ }) => {
    await inventoryPage.addProductToCart('Sauce Labs Fleece Jacket');
    await expect(Number(await inventoryPage.getCart())).toBeGreaterThan(0);
})

test(`validate footer elements`, async ({ }) => {
    let footerElCount = (await inventoryPage.getFooterDetails()).length;
    console.log(` the total footer elements are => ${footerElCount}`);
    expect(footerElCount).toBeGreaterThan(0);
})