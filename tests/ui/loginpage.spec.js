const {test, expect} = require('@playwright/test');
require('dotenv').config();

test.only('@functional login with valid credentials', async ({page}) => {
    // console.log('EMAIL:', process.env.USER1_EMAIL);
    // console.log('PASS:', process.env.USER1_PASSWORD ? 'loaded' : 'MISSING');
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('input#userEmail').fill(process.env.USER1_EMAIL);
    await page.locator('#userPassword').fill(process.env.USER1_PASSWORD);
    await page.locator('#login').click();
    console.log(await page.title());
    await expect(page).toHaveTitle('Let\'s Shop');
});

test('@functional login with invalid credentials', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('input#userEmail').fill(process.env.USER1_EMAIL);
    await page.locator('#userPassword').fill(process.env.USER1_PASSWORD);
    await page.locator('#login').click();
    await expect(page.getByRole('alert', { name: 'Incorrect email or password.' })).toContainText(" Incorrect email or password. ");
});