import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.premierinn.com/gb/en/home.html');
  await page.getByRole('button', { name: 'Necessary Only' }).click();
  await page.getByRole('textbox', { name: 'Enter place, postcode or hotel' }).click();
  await page.getByRole('textbox', { name: 'Enter place, postcode or hotel' }).fill('london');
  await page.getByText('London, UK', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Check in / Check out' }).click();
  await page.getByRole('button', { name: 'Tuesday 5 August' }).click();
  await page.getByRole('button', { name: 'Friday 8 August' }).click();
  await page.getByRole('button', { name: 'Done' }).click();
  await page.getByRole('button', { name: 'Search' }).click();
  await page.goto('chrome-error://chromewebdata/');
  await page.locator('#content').click();
  await page.locator('#content').click();
  await page.getByText('ERR_HTTP2_PROTOCOL_ERROR').click({
    button: 'right'
  });
  await page.getByText('ERR_HTTP2_PROTOCOL_ERROR').click({
    button: 'right'
  });
});