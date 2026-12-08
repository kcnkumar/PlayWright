import { test, expect } from '../../src/fixtures/pageFixture';

test(`intercept the network call`, async ({ page }) => {
    page.route("**/api-mocking/api/v1/fruits", async (routePath) => {
        console.log(routePath.request().method());
        console.log(routePath.request().url());
        console.log(await routePath.continue());
    });
    await page.goto("https://demo.playwright.dev/api-mocking/");
    await page.waitForTimeout(2500);
})