const {test, expect, request} = require('@playwright/test');
const credentials = require('../../utility/testdata.json');
const {ApiUtils} = require('../../utility/ApiUtils.js');
const loginPayload = {userEmail: credentials.username, userPassword: credentials.password};
const ordersPayload = {orders: [{country: credentials.countryFull, productOrderedId: credentials.productOrderedId}]};
let token;
let response;

test.beforeAll('get response' ,async () => {
    const apiContext = await request.newContext();
    const apiuti = new ApiUtils(apiContext, loginPayload);
    response = await apiuti.createOrder(ordersPayload);
});

test('handling security testing', async ({page}) => {
    page.addInitScript((item) => {
        window.localStorage.setItem('token',item)
    },response.token);
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("//button[@routerlink='/dashboard/myorders']").click();

    page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*', 
       async route => {
            await route.continue({url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b1a9c53f1e24e33a3f1798b'})
        }
    )
    await page.locator("button:has-text('View')").first().click();
    await page.pause();
})