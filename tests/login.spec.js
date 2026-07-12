//Login once and store all application cookies in cypress.env.json file
//This will help us to avoid login again and again for each test case
//We can use this approach to store cookies for any application and use it in our tests
const { test, expect } = require('@playwright/test');
let webContext;
test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    //const pageTitle = await page.title();
    await page.goto("https://staging-360.onclusive.com/")
    await page.getByLabel('Email address').fill('dipanshu.singh+fms01@onclusive.com', { timeout: 100000 });
    await page.getByRole('button', { name: 'Continue' }).click();

    await page.getByRole('textbox', { name: 'Password' }).fill('Welcome@1234', { timeout: 100000 });

    await page.getByRole('button', { name: 'Continue' }).click();
    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });
});

// test.afterAll(async () => {
//     await webContext?.close();
// });


// test ('login2', async ({})=>{
//     const page= await webContext.newPage();
//     await page.goto('https://staging-360.onclusive.com/search');
//     await page.waitForLoadState('networkidle');
//     await page.screenshot({path: 'screenshot.png'});
//     await page.locator('svg').first().click();
//     await page.locator('svg').first().click();
//     await page.locator('svg').first().click();
//     await page.locator('svg').first().click();
//     await page.getByText('Spike 01').click();
//     await page.getByText('Cookie PreferencesHelp us').click();
//   await page.getByText('Cookie PreferencesHelp us').click();
//   await page.getByText('LeBron James').click();
//   await page.getByText('Unlock Web Article').click();
//   await page.getByText('Unlock Digital Article').nth(1).click();
// });

test('visual testing', async({ })=>{
    const page= await webContext.newPage();
    await page.goto('https://staging-360.onclusive.com/');
    await page.waitForLoadState('networkidle');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page).toHaveScreenshot('homepage.png', {
        animations: 'disabled',
        maxDiffPixelRatio: 0.02,
        threshold: 0.2,
    });
})
