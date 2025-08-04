import {test, expect} from '@playwright/test';
import { QspLoginPage } from '../Page Objects/QspLoginPage';

test('qsp login', async({page})=>{

    const qspLoginPage =  new QspLoginPage(page);

    await qspLoginPage.navigateTo('https://demoapps.qspiders.com/ui/login');
    // await qspLoginPage.login('abc@xyz.com', 'password');

    await (await qspLoginPage.getEmailTextField()).fill('abc@xyz.com');
    await (await qspLoginPage.getPasswordTextField()).fill('password');
    await (await qspLoginPage.getLoginButton()).click();
    
    await page.waitForTimeout(5000);

});