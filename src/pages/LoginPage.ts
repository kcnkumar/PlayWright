import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
    private readonly userName: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;
    private readonly errorHeading: Locator;
    constructor(page: Page) {
        super(page);

        this.userName = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorHeading = page.locator("//h3");
    }
    async gotoLoginPage(): Promise<void> {
        await this.page.goto('/');
    }
   

    async fillUserName(username: string): Promise<void> {
        await this.userName.fill(username);
    }

    async fillPassword(password: string): Promise<void> {
        await this.password.fill(password);
    }

    async clickLoginButton(): Promise<void> {
        await this.loginButton.click();
    }

    async doLogin(uName: string, password: string): Promise<void> {
        await this.page.goto('/');
        await this.userName.fill(uName);
        await this.password.fill(password);
        await this.loginButton.click();
    }
    async validateBlankUser(): Promise<string> {
        let errorMessage = this.errorHeading.innerText();
        return errorMessage;
    }
}