const {test, expect, request} = require('@playwright/test');
const credentials = require('../../utility/testdata.json');
const {ApiUtils} = require('../../utility/ApiUtils.js');
require('dotenv').config();
// const loginPayload = {userEmail: credentials.username, userPassword: credentials.password};
const loginPayload = {userEmail: process.env.USER1_EMAIL, userPassword: process.env.USER1_PASSWORD};
// const ordersPayload = {orders: [{country: credentials.countryFull, productOrderedId: credentials.productOrderedId}]};
const ordersPayload = {orders: [{country: credentials.countryFull, productOrderedId: credentials.productOrderedId}]};
let token;
let response;

test.beforeAll('get token' ,async () => {
    const apiContext = await request.newContext();
    const apiuti = new ApiUtils(apiContext, loginPayload);
    token = await apiuti.getToken();
    response = await apiuti.createOrder(ordersPayload);
});

test("app login", async ({page}) => {
    page.addInitScript((item) => {
        window.localStorage.setItem('token',item)
    },token);
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    // await page.locator("card-body").first().waitFor();
    // await page.pause();
})

test.only("check the availability of order in order list", async ({page}) => {
    page.addInitScript((item) => {
        window.localStorage.setItem('token',item)
    },response.token);
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("//button[@routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const listOfOrders = await page.locator("tbody tr");
    const listOfOrdersCount = await page.locator("tbody tr th").count();
    for (let i = 0; i < listOfOrdersCount; i++) {
        const roworderid = await listOfOrders.nth(i).locator("th").textContent();
        if (response.orderID.includes(roworderid)) {
            expect(response.orderID).toContain(roworderid)
            await listOfOrders.nth(i).getByText("View").click();
            break;
        }
    }

})