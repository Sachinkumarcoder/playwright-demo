const {test, expect} = require('@playwright/test');

test('handling visual testing', async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").waitFor();
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
});