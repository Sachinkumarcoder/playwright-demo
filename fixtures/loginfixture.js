const base = require('@playwright/test');

exports.customTest = base.test.extend(
    {
        authenticationPage: async ({ browser }, use) => {
            const context = await browser.newContext();
            const page = await context.newPage();
            await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
            await page.locator("#userEmail").fill("sample123abc@gmail.com");
            await page.locator("#userPassword").fill("Sample@123");
            await page.locator("#login").click();
            await page.waitForLoadState('networkidle');
            await use(page);
            await page.close();
        },
        testDataForOrder: {
            email: "sample123abc@gmail.com",
            password: "Sample@123"
        }
    }
)