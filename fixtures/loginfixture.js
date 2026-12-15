const base = require('@playwright/test');
require('dotenv').config();

exports.customTest = base.test.extend(
    {
        authenticationPage: async ({ browser }, use) => {
            const context = await browser.newContext();
            const page = await context.newPage();
            await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
            await page.locator("#userEmail").fill(process.env.USER1_EMAIL);
            await page.locator("#userPassword").fill(process.env.USER1_PASSWORD);
            await page.locator("#login").click();
            await page.waitForLoadState('networkidle');
            await use(page);
            await page.close();
        },
        testDataForOrder: {
            email: process.env.USER1_EMAIL,
            password: process.env.USER1_PASSWORD
        }
    }
)