const {test} = require('@playwright/test');
require('dotenv').config();
let webContext;

test('handling storage state', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill(process.env.USER1_EMAIL);
    await page.locator("#userPassword").fill(process.env.USER1_PASSWORD);
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    context.storageState({path: 'State.json'});
    webContext = await browser.newContext({storageState: 'state.json'});
});

test('handling orders', async () => {
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("//button[@routerlink='/dashboard/myorders']").click();
})