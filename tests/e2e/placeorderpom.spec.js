const { test, expect } = require('@playwright/test');
const {pomanager} = require('../../POM/pomanager');
require('dotenv').config();
// const details = require('../../utility/testdata.json')

test('place an order', async ({ page }) => {
    test.setTimeout(60 * 1000);
    const po = new pomanager(page);
    const loginpage = po.getLoginPage();
    await loginpage.goto();
    // await loginpage.validLogin(details.username,details.password);
    await loginpage.validLogin(process.env.USER1_EMAIL,process.env.USER1_PASSWORD);
});

