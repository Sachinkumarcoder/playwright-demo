const {test, expect} = require('@playwright/test');
require('dotenv').config();

test('@functional Handling static dropdown', async ({page})=> {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    const staticDropdown = page.locator("select.form-control");
    await staticDropdown.selectOption("Female");
    // await page.pause();
});

test('@functional Handling bootstrap dropdown', async ({page}) => {
    await page.goto("https://seleniumpractise.blogspot.com/2016/08/bootstrap-dropdown-example-for-selenium.html#");
    await page.getByRole('button', {name: "Tutorials"}).click();
    await page.getByText("JavaScript").click();
    // await page.pause();
});

test('@functional Handling autosuggestion dropdown', async ({page}) => {
    await page.goto("https://demo.automationtesting.in/AutoComplete.html");
    await page.locator('#searchbox').pressSequentially("ind");
    await page.waitForLoadState('networkidle');
    const allWords =await page.locator('#ui-id-1').allTextContents();
    console.log(allWords)
    console.log(allWords.length)
});

test('@functional Handling checkboxes', async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("#exampleCheck1").click();
    await expect(page.locator("#exampleCheck1")).toBeChecked();
    await page.locator("#exampleCheck1").uncheck();
    expect(await page.locator("#exampleCheck1").isChecked()).toBeFalsy();
});

test('@functional Handling child windows', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
    const [newPage] = await Promise.all([context.waitForEvent('page'), page.getByRole('link', {name: 'Top Deals'}).click()]);
    await newPage.locator("#search-field").fill("1");
    // await newPage.pause();
});

test('@functional Handling different assertions', async ({page}) => {
    test.setTimeout(60*1000); // Test timeout for single test in test level
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login", {timeout: 8*1000});
    await page.locator('input#userEmail').fill(process.env.USER1_EMAIL);
    await page.locator('#userPassword').fill(process.env.USER1_PASSWORD, {timeout: 10*1000});
    await page.locator('#login').click();
    console.log(await page.title());
    await expect(page).toHaveTitle('Let\'s Shop', {timeout:11*1000});
});




