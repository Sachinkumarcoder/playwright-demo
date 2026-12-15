const {test, expect,chromium} = require('@playwright/test')
require('dotenv').config();

test('get single product', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('input#userEmail').fill(process.env.USER1_EMAIL);
    await page.locator('#userPassword').fill(process.env.USER1_EMAIL);
    await page.locator('#login').click();
    const firstProduct = await page.getByText("ADIDAS ORIGINAL").textContent();
    console.log(firstProduct);
    expect(firstProduct).toEqual("ADIDAS ORIGINAL");
});

test.only('get list of all product', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('input#userEmail').fill(process.env.USER1_EMAIL);
    await page.locator('#userPassword').fill(process.env.USER1_PASSWORD);
    await page.locator('#login').click();
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const allProducts = await page.locator(".card-body b").allTextContents();
    console.log(allProducts);
});

