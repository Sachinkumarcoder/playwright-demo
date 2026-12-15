const { test, expect } = require('@playwright/test');
require('dotenv').config();

test('place an order', async ({ page }) => {
    test.setTimeout(60 * 1000);
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator("#userEmail").fill(process.env.USER1_EMAIL);
    await page.locator("#userPassword").fill(process.env.USER1_PASSWORD);
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    const totalProducts = page.locator('.card-body');
    const count = await totalProducts.count()
    for (let i = 0; i < count; i++) {
        if (await totalProducts.nth(i).locator("b").textContent() === "ADIDAS ORIGINAL") {
            await totalProducts.nth(i).locator("text =  Add To Cart").click();
            break;
        }
    }
    await page.locator("//button[@routerlink='/dashboard/cart']").click();
    await page.locator(".cartSection h3").first().waitFor();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind");
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optioncount = await dropdown.locator("button").count();
    for (let i = 0; i < optioncount; i++) {
        if (await dropdown.locator("button").nth(i).textContent() === ' India') {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    await page.locator("text=Place Order ").click();
    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderID);
    await page.locator("//button[@routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const listOfOrders = await page.locator("tbody tr");
    const listOfOrdersCount = await page.locator("tbody tr th").count();
    for (let i = 0; i < listOfOrdersCount; i++) {
        const roworderid = await listOfOrders.nth(i).locator("th").textContent();
        if (orderID.includes(roworderid)) {
            expect(orderID).toContain(roworderid)
            await listOfOrders.nth(i).getByText("View").click();
            break;
        }
    }

})
