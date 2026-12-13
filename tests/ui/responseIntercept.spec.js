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

test("check the empty order message", async ({page}) => {
    page.addInitScript((item) => {
        window.localStorage.setItem('token',item)
    },response.token);
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

        page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
        async route => {
            const response = await route.fetch();
            const responsejson = await response.json();
            responsejson.data = [];
            responsejson.message = "No Orders";
            await route.fulfill({response, json: responsejson});
            console.log(responsejson);
        }
     )

    await page.locator("//button[@routerlink='/dashboard/myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
})