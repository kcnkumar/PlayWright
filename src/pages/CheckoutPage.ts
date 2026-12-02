import { Locator, Page } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

export class CheckoutPage extends BasePage {
    private readonly fName: Locator;
    private readonly lName: Locator;
    private readonly postalCode: Locator;
    private readonly cancelBtn: Locator;
    private readonly continueBtn: Locator;
    private readonly validateError: Locator;

    constructor(page: Page) {
        super(page);
        this.fName = page.locator("input#first-name");
        this.lName = page.locator("input#last-name");
        this.postalCode = page.locator("input#postal-code");
        this.cancelBtn = page.getByRole("button", { name: "Cancel" });
        this.continueBtn = page.getByRole("button", { name: "Continue" });
        this.validateError = page.locator("//h3");
    }

    async fillUserDetails(fn: string, ln: string, postCode: string): Promise<void> {
        await this.fName.fill(fn);
        await this.lName.fill(ln);
        await this.postalCode.fill(postCode);
    }
    async continueCheckout(): Promise<void> {
        await this.continueBtn.click();
    }
    async cancelCheckout(): Promise<void> {
        await this.cancelBtn.click();
    }
    async verifyError(): Promise<string> {
        return await this.validateError.innerText();
    }
}