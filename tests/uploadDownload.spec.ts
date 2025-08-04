import {test, expect} from '@playwright/test';
import path from 'path';

test('upload handling', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(1000);
    await page.locator('#singleFileInput').scrollIntoViewIfNeeded();
    // console.log(path.join(__dirname, '../package.json'));
    await page.locator('#singleFileInput').setInputFiles(path.join(__dirname, '../package.json'));
    await page.waitForTimeout(1000);
    await expect(page.locator('#singleFileStatus')).not.toBeVisible();
    // console.log(await page.locator('#singleFileInput').inputValue());
    await page.getByRole('button', {name: 'Upload Single File'}).click();
    await page.waitForTimeout(1000);
    await expect(page.locator('#singleFileStatus')).toBeVisible();
    

});

test('premier', async({page})=>{

    await page.goto('https://www.premierinn.com/gb/en/account/register.html');

    await page.getByRole('button', {name: 'Accept all cookies'}).click();

    await expect(page.getByRole('button', {name: 'Accept all cookies'})).not.toBeVisible();

    await page.waitForTimeout(5000);


});


test.only('handling dowanload', async({page})=>{
    
    const downloadPromise = page.waitForEvent('download');
    const text = 'Hello World in downloaded file.'
    const fileName = 'downloadedTxt.txt'
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0');

    await page.locator('#writeArea').fill(text);
    await page.locator('#fileName').clear();
    await page.locator('#fileName').fill(fileName);
    await page.locator('#downloadButton').click();
    const download = await downloadPromise;
    await download.saveAs('./download/'+fileName);
    console.log('file is '+download.suggestedFilename());
    
    expect(download.suggestedFilename()).toBe(fileName);
});