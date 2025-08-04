import {test, expect} from '@playwright/test';

test('handling window', async ({browser})=>{

    const context = await browser.newContext();
    let page = await context.newPage();

    await page.goto('https://demoapps.qspiders.com/ui/browser?sublist=0');
    await page.waitForTimeout(1000);
    let pagePromise = context.waitForEvent('page');
    await page.getByRole('button', {name: 'View more'}).nth(0).click();
    await page.waitForTimeout(1000);
    let newPage = await pagePromise;
    await newPage.waitForTimeout(1000);
    await newPage.getByRole('button', {name: 'Add to Cart'}).click();
    /* await newPage.waitForTimeout(5000);
    await newPage.close();
    await page.waitForTimeout(1000);
    await page.getByRole('button', {name: 'View more'}).nth(0).click();
    await page.waitForTimeout(1000); */

    let allPages = context.pages();
    console.log(allPages.length);
    await allPages[1].close();
    allPages = context.pages();
    console.log(allPages.length);
    await allPages[0].bringToFront();
    console.log(await allPages[0].title());

});