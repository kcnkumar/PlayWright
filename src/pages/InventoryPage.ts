import { BasePage } from './BasePage';
import { Page, Locator } from '@playwright/test';

export class InventoryPage extends BasePage {

    private readonly productList;
    private readonly footerLinks;
    private readonly addToCart;
    private readonly verifyCart;
    private readonly gotoCheckout;
    constructor(page: Page) {
        super(page);
        this.productList = page.locator("div.inventory_list div.inventory_item a[id*='title']");
        this.footerLinks = page.locator("ul.social>li>a");
        this.addToCart = page.getByRole('button', { name: 'Add to cart' });
        this.verifyCart = page.locator("span.shopping_cart_badge");
        this.gotoCheckout = page.locator("button#checkout");
    }

    async getProductCount(): Promise<number> {

        return await this.productList.count();
    }
    async getPRoductDetails(): Promise<string[]> {
        return await this.productList.allInnerTexts();
    }
    async addProductToCart(pName: string): Promise<void> {
        let allProducts = await this.productList.all();
        for (let product of allProducts) {
            if ((await product.innerText()).includes(pName)) {
                await product.click();

                break;
            }
        }
        await this.addToCart.first().click();
    }
    async getCart(): Promise<string> {
        if (await this.verifyCart.isVisible()) {
            // console.log(await this.verifyCart.innerText())
            return this.verifyCart.innerText()
        }
        return "";
    }
    async getFooterDetails(): Promise<Locator[]> {

        return await this.footerLinks.all();
    }
    async continueCheckout(): Promise<void> {
        await this.gotoCheckout.click();
    }
}