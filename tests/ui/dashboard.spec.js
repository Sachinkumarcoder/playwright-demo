const {test, expect,chromium} = require('@playwright/test')
test('get single product', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('input#userEmail').fill('sample123abc@gmail.com');
    await page.locator('#userPassword').fill('Sample@123');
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
    await page.locator('input#userEmail').fill('sample123abc@gmail.com');
    await page.locator('#userPassword').fill('Sample@123');
    await page.locator('#login').click();
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const allProducts = await page.locator(".card-body b").allTextContents();
    console.log(allProducts);
});

