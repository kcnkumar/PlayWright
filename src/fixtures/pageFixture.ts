import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage'
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

//define the type of fixture and pass respectives classes
type pageFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage
}

export const test = baseTest.extend<pageFixtures>({
    loginPage: async ({ page }, use) => {
        let loginPage = new LoginPage(page);
        await loginPage.gotoLoginPage();
        await use(loginPage);
    },
    inventoryPage: async ({ page }, use) => {
        let inventoryPage = new InventoryPage(page);
        use(inventoryPage);
    },
    cartPage: async ({ page }, use) => {
        let cartPage = new CartPage(page);
        use(cartPage);
    },
    checkoutPage: async ({ page }, use) => {
        let checkoutPage = new CheckoutPage(page);
        use(checkoutPage);
    }

});
export { expect } from '@playwright/test';