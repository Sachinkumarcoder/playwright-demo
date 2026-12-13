const {test} = require('@playwright/test');
const obj = JSON.parse(JSON.stringify(require('../../utility/testdata.json')))

for(let data of obj){
    test(`@functional handling data driven testing ${data.user}`, async ({page}) => {
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await page.locator("#userEmail").fill(data.username);
        await page.locator("#userPassword").fill(data.password);
    await page.locator("#login").click();
})
}