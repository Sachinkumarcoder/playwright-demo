const {test, expect} = require('@playwright/test');

test.only('@functional login with valid credentials', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('input#userEmail').fill('sample123abc@gmail.com');
    await page.locator('#userPassword').fill('Sample@123');
    await page.locator('#login').click();
    console.log(await page.title());
    await expect(page).toHaveTitle('Let\'s Shop');
});

test('@functional login with invalid credentials', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('input#userEmail').fill('sample123abc@gmail.com');
    await page.locator('#userPassword').fill('Sample@123dfg');
    await page.locator('#login').click();
    await expect(page.getByRole('alert', { name: 'Incorrect email or password.' })).toContainText(" Incorrect email or password. ");
});