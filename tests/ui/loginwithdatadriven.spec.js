const {test} = require('@playwright/test');
const obj = JSON.parse(JSON.stringify(require('../../utility/testdata.json')));
require('dotenv').config();

for(let data of obj){
    test(`@functional handling data driven testing ${data.user}`, async ({page}) => {
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await page.locator("#userEmail").fill(process.env[`${userKey}_EMAIL`]);
        await page.locator("#userPassword").fill(process.env[`${userKey}_PASSWORD`]);
    await page.locator("#login").click();
})
}