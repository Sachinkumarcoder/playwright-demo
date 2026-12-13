const {test, expect} = require('@playwright/test');
const path = require('path');

test('handling web based pop ups', async ({page}) => {
    await page.goto("https://qaautomationlabs.com/testing/window-popup-modal.php");
    await page.locator("button.btn.btn-success.mr-1").click();
    await page.locator("//button[@data-testid='modal-success-close-btn']").click();
});

test('handling java based alert pop up', async ({page}) => {
    await page.goto("https://qaautomationlabs.com/testing/javaScript-alert.php");
    page.on('dialog', (dialog) => {
        dialog.accept();
    })
    await page.locator("//button[@onclick='showAlert()']").click();
});

test('handling java based confirmation pop up', async ({page}) => {
    await page.goto("https://qaautomationlabs.com/testing/javaScript-alert.php");
    page.on('dialog', (dialog) => {
        dialog.dismiss();
    })
    await page.locator("//button[@onclick='showConfirm()']").click();
});

test('handling java based prompt pop up', async ({page}) => {
    await page.goto("https://qaautomationlabs.com/testing/javaScript-alert.php");
    page.on('dialog', (dialog) => {
        dialog.accept("test");
    })
    await page.locator("//button[@onclick='showPrompt()']").click();
    await page.pause();
});

test('handling frames', async ({page}) => {
    await page.goto("https://qaautomationlabs.com/testing/iframe.php");
    const frame1 = page.frameLocator("//iframe[@name='iframe1']");
    await frame1.locator("//button[@data-testid='iframe1-button']").click();
    await page.pause();
});

test('handling shadow DOM', async ({page}) => {
    await page.goto("https://qaautomationlabs.com/testing/shadow-dom.php");
    const text = await page.locator("#shadow-host").locator(".box").textContent();
    console.log(text);
});

test('handling drag and drop 1', async ({page}) => {
    await page.goto("https://qaautomationlabs.com/testing/drag-and-drop.php");
    const items = page.locator("#sortableList li");
    await items.first().dragTo(items.nth(2));
    await page.pause();
});

test('handling drag and drop 2', async ({page}) => {
    await page.goto("https://demo.testautomationtv.com/drag-drop");
    const allDays = page.locator("#available-days div");
    await allDays.nth(-1).dragTo(page.locator("#selected-days"));
    await page.pause();
});

test('handling file upload 1', async ({page}) => {
    await page.goto("https://qaautomationlabs.com/testing/file-upload.php");
    await page.locator("//input[@type='file']").setInputFiles('C:/Users/HP/Downloads/TestMu_SDET1_Hiring_Rubric.pdf');
    await page.locator("//input[@type='file']").setInputFiles([]);
    await page.pause();
});

test('handling file upload 2', async ({page}) => {
    await page.goto("https://qaautomationlabs.com/testing/file-upload.php");
    const [filechooser] = await Promise.all([page.waitForEvent('filechooser'), page.locator('.file-label').click()]);
    await filechooser.setFiles(path.join('C:\\Users\\HP\\Documents\\Playwright-Interview\\testdata\\TestMu_SDET1_Hiring_Rubric.pdf'));
    await page.pause();
});

test.only('handling file download', async ({page}) => {
    await page.goto("https://qaautomationlabs.com/testing/file-download.php");
    await page.locator('textarea#textInput').fill("test");
    await page.locator("//button[@onclick='generateFile()']").click();
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator("#downloadLink").click()])
    await download.saveAs('C:\\Users\\HP\\Documents\\Playwright-Interview\\testdata\\out.txt');
})



