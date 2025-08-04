import { test, expect } from '@playwright/test';

test('all test@sanity', async ({ page }) => {

    await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
    await page.waitForTimeout(1000 );
    
    // login handling
    await page.getByPlaceholder('Enter your name').fill('Anders Hejlsberg');
    await page.waitForTimeout(1000 );
    await page.getByPlaceholder('Enter Your Email').fill('temp@email.org');
    await page.waitForTimeout(1000 );
    await page.getByPlaceholder('Enter your password').fill('password');
    await page.waitForTimeout(1000 );
    await page.getByRole('button', {name: 'Register'}).click();
    await page.waitForTimeout(1000 );
    
}

);