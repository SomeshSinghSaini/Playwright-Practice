import {test, expect} from '@playwright/test';

test('frame handling', async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/frames?sublist=0');
    await page.waitForTimeout(1000);
    const frame = page.frameLocator('[class="w-full h-96"]');
    await frame.locator('#username').fill('somesh');
    await page.waitForTimeout(1000);
    await frame.locator('#password').fill('somesh007');
    await page.waitForTimeout(1000);
    await frame.locator('#submitButton').click();
    await page.waitForTimeout(1000);

});

test('nested frame handling', async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/frames?sublist=0');
    await page.waitForTimeout(1000);
    await page.getByRole('link', {name: 'Nested iframe'}).click();
    await page.waitForTimeout(1000);
    const parentFrame =  page.frameLocator('[class="w-full h-96"]');
    console.log('frame located');
    const username =  await parentFrame.locator('[class="para"]').nth(0).textContent();
    const password =  await parentFrame.locator('[class="para"]').nth(1).textContent();
    const confirmPassword =  await parentFrame.locator('[class="para"]').nth(2).textContent();

    console.log(username+' '+password+' '+confirmPassword);

    const childFrame = parentFrame.frameLocator('//div[@class="form_container"]//iframe');
    await childFrame.locator('#email').fill(username);
    await childFrame.locator('#password').fill(password);
    await childFrame.locator('#confirm-password').fill(confirmPassword);
    await page.waitForTimeout(3000);
    await childFrame.locator('#submitButton').click();
    await page.waitForTimeout(2000);

});

test('multiple parallel frame handling', async({page})=>{


    await page.goto('https://demoapps.qspiders.com/ui/frames?sublist=0');
    await page.waitForTimeout(1000);
    await page.getByRole('link', { name: 'Multiple iframe', exact: true }).click();
    await page.waitForTimeout(1000);
    const frames =  page.frames();
    console.log(frames.length);
    const signUpFrame = frames[1];
    const logInFrame = frames[2];
    let username =  (await page.locator('//article[@class="leading-7 mt-2 text-base w-1/2"]//p').nth(0).textContent()+'').split(':')[1].trim();
    let password =  (await page.locator('//article[@class="leading-7 mt-2 text-base w-1/2"]//p').nth(1).textContent()+'').split(':')[1].trim();
    let confirmPassword =  (await page.locator('//article[@class="leading-7 mt-2 text-base w-1/2"]//p').nth(2).textContent()+'').split(':')[1].trim();

    await signUpFrame.locator('#email').fill(username);
    await signUpFrame.locator('#password').fill(password);
    await signUpFrame.locator('#confirm-password').fill(confirmPassword);
    await page.waitForTimeout(3000);
    await signUpFrame.locator('#submitButton').click();
    await page.waitForTimeout(2000);

    username =  (await page.locator('//article[@class="ms-20 leading-7 mt-6 text-base w-1/2"]//p').nth(0).textContent()+'').split(':')[1].trim();
    password =  (await page.locator('//article[@class="ms-20 leading-7 mt-6 text-base w-1/2"]//p').nth(1).textContent()+'').split(':')[1].trim();

    await logInFrame.locator('#username').fill(username);
    await logInFrame.locator('#password').fill(password);
    await page.waitForTimeout(3000);
    await logInFrame.locator('#submitButton').click();
    await page.waitForTimeout(2000);

});

test.only('multiple with nested', async({page})=>{

    await page.goto('https://demoapps.qspiders.com/ui/frames?sublist=0');
    await page.waitForTimeout(1000);
    await page.getByRole('link', { name: 'Nested with Multiple iframe', exact: true }).click();
    await page.waitForTimeout(1000);
    const frame =  page.frameLocator('[class="w-full h-96"]');
    console.log(frame);
    // console.log((page);
    console.log((page.frames())[1]);

});