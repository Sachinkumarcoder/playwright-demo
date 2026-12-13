const {test} = require('@playwright/test');

test('@functional handling network abort', async ({page}) => {
    page.route('**/*.{jpg,png}', route => {
        console.log(`Aborted ${route.request().url()}`)
        route.abort()
});
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
    // await page.pause();
})