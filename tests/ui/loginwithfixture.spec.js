const {expect}= require('@playwright/test');
const {customTest} = require('../../fixtures/loginfixture');

customTest('@functional login into web app', async ({authenticationPage, testDataForOrder}) => {
    await authenticationPage.goto("https://rahulshettyacademy.com/client/#/auth/login");
})
