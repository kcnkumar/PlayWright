import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    // private variables
    private readonly productName: Locator;
    private readonly removeButton: Locator;
    private readonly continueShoppingBtn: Locator;
    private readonly checkoutBtn: Locator;
    private readonly cartOption: Locator;
    constructor(page: Page) {
        super(page);
        this.productName = page.locator("div.inventory_item_name");
        this.removeButton = page.locator("//button[text()= 'Remove']");
        this.continueShoppingBtn = page.getByRole("button", { name: "Continue Shopping" });
        this.checkoutBtn = page.getByRole("button", { name: "Checkout" });
        this.cartOption = page.locator("a.shopping_cart_link");
    }

    //public methods
    async gotoCartPage(): Promise<void> {
        await this.cartOption.click();
    }

    async getProductDetails(): Promise<string[]> {
        return await this.productName.allInnerTexts();
    }
    //this built keeping one product in cart!!
    async removeProduct(): Promise<void> {
        await this.removeButton.click();
    }

    async doContinueShopping(): Promise<void> {
        await this.continueShoppingBtn.click();
    }

    async gotoCheckoutPage(): Promise<void> {
        await this.checkoutBtn.click();
    }
}