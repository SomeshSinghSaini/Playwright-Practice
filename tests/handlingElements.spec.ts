import { test, expect } from '@playwright/test';

test('checkbox', async( { page } ) => {
    
    // checkbox handling
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
    await page.waitForTimeout(1000 );
    await page.getByText('Check Box').click();
    await page.locator('#domain_a').check();
    await page.waitForTimeout(1000);
    await expect(page.locator('#domain_a')).toBeChecked();
    await page.locator('#domain_a').uncheck();
    await page.waitForTimeout(1000);
    await expect(page.locator('#domain_a')).not.toBeChecked();

});

test('radio button', async({page}) => {

    // Radio button
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
    await page.waitForTimeout(1000 );
    await page.getByText('Radio Button').click();
    await page.waitForTimeout(1000);
    await page.locator('input[type="radio"][value="Upi"]').check();
    await page.waitForTimeout(1000);
    await expect(page.locator('input[type="radio"][value="Upi"]')).toBeChecked();
    await page.waitForTimeout(1000);
    await page.locator('input[type="radio"][value="wallet"]').check();
    await page.waitForTimeout(1000);
    await expect(page.locator('input[type="radio"][value="wallet"]')).toBeChecked();
    await page.waitForTimeout(1000);
    await expect(page.locator('input[type="radio"][value="Upi"]')).not.toBeChecked();
    await page.waitForTimeout(1000);

});

test('single dropdown', async({page}) =>{

    await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
    await page.waitForTimeout(1000);
    await page.getByText('Dropdown', {exact:true}).click();
    await page.waitForTimeout(1000);
    await page.locator('#country_code').selectOption('+92');
    await page.waitForTimeout(1000);
    await expect(page.locator('#country_code')).toHaveValue('+92');
    await page.waitForTimeout(1000);

})

test('multi dropdown', async({page}) =>{

    await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
    await page.waitForTimeout(1000);
    await page.getByText('Dropdown', {exact:true}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('link', {name : 'Multi Select'} ).click();
    await page.waitForTimeout(1000);
    await page.locator('#select-multiple-native').selectOption(['White Gold Plated Pr...','Solid Gold Petite Mi...']);
    await page.waitForTimeout(1000);
    // await expect(page.locator('#select-multiple-native')).toHaveValues(['White Gold Plated Princess','Solid Gold Petite Micropave']);
    // await page.waitForTimeout(1000);
    await page.getByRole('button', {name : 'Add'}).click();
    await page.waitForTimeout(1000);
   
})

test('double click', async({page}) =>{

    await page.goto('https://qa-practice.netlify.app/double-click');
    await page.waitForTimeout(1000);
    await page.locator('#double-click-btn').dblclick();
    await page.waitForTimeout(1000);
    await expect(page.locator('#double-click-result')).toBeVisible();
    await page.waitForTimeout(1000);
   
})

test('drag and drop', async({page}) =>{

    await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
    await page.waitForTimeout(1000);
    await page.getByText('Mouse Actions').click();
    await page.waitForTimeout(1000);
    await page.getByText('Drag & Drop').click();
    await page.waitForTimeout(1000);
    await page.getByText('Drag Position').click();
    await page.waitForTimeout(1000);
    await page.getByText('Mobile Charger').dragTo(page.getByText('Mobile Accessories'));
    await page.waitForTimeout(1000);
   
})

test('scroll', async({page}) =>{

    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(1000);
    await page.getByTitle('Search in').click();
    await page.waitForTimeout(1000);
    await page.getByTitle('Search in').hover({'position': {
        x: 0,
        y: 20
    }});
    await page.waitForTimeout(1000);
    await page.mouse.wheel(0,30);
    await page.waitForTimeout(1000);
    await page.getByText('Amazon Pay on Merchants').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
   
})

test('right click', async({page})=>{

    await page.goto('https://www.onlinemictest.com/mouse-test/');
    await page.waitForTimeout(1000);
    await page.mouse.wheel(0,200);
    await page.locator('#mouse-2').click({button: 'right'});
    await page.waitForTimeout(1000);
    await expect(page.locator('#mouse-2')).toHaveClass('visited');
    await page.waitForTimeout(1000);

});

test('keyboard actions', async({page})=>{

    await page.goto('https://demoapps.qspiders.com/ui/keyboard?sublist=0');
    await page.waitForTimeout(1000);
    await page.locator('[name="handleInput"]').click();
    await page.waitForTimeout(1000);
    await page.keyboard.type('K');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);

});

test('javascript alert popups', async({page})=>{

    await page.goto('https://demoapps.qspiders.com/ui/alert?sublist=0');
    await page.waitForTimeout(1000);
    await page.getByRole('checkbox').nth(0).check();
    await page.waitForTimeout(1000);
    page.on('dialog', async dialog =>{
        console.log(dialog.message());
        console.log(dialog.type());
        dialog.accept();
    });
    await page.waitForTimeout(1000);
    await page.locator('#deleteButton').click();
    await page.waitForTimeout(1000);

});

test('javascript prompt popups', async({page})=>{

    await page.goto('https://demoapps.qspiders.com/ui/alert?sublist=0');
    await page.waitForTimeout(1000);
    await page.getByRole('link', {name: 'Prompt'}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('checkbox').nth(0).check();
    await page.waitForTimeout(1000);
    page.on('dialog', async dialog =>{
        console.log(dialog.message());
        await page.waitForTimeout(1000);
        console.log(dialog.type());
        await page.waitForTimeout(1000);
        await dialog.accept('Hello World');
        await page.waitForTimeout(1000);
    });
    await page.waitForTimeout(1000);
    await page.locator('#deleteButton').click();
    await page.waitForTimeout(1000);

});

test.only('authentication popups', async({browser})=>{

    
    const context = await browser.newContext({
        httpCredentials: {
            username: 'admin',
            password: 'admin'
        }
    });

    const page = await context.newPage();
    await page.goto('https://basic-auth-git-main-shashis-projects-4fa03ca5.vercel.app/');
    await page.waitForTimeout(2000);

    // try this from 1 previous step, clicking on login button

});