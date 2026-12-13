const {test} = require('@playwright/test');

test('handling screenshots of complete webpage', async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.screenshot({path: 'screenshot1.png'});
});

test.only('handling screenshot of specific web element', async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator(".login-title").screenshot({path: 'screenshot2.png'});
});