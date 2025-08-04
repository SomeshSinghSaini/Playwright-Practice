import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.premierinn.com/gb/en/home.html');
  await page.getByRole('button', { name: 'Accept all cookies' }).click();
  await page.getByRole('textbox', { name: 'Enter place, postcode or hotel' }).click();
  await page.getByRole('textbox', { name: 'Enter place, postcode or hotel' }).click();
  await page.getByRole('textbox', { name: 'Enter place, postcode or hotel' }).fill('london');
  await page.getByText('London, UK', { exact: true }).click();
  await page.getByText('London, UK', { exact: true }).click();
  await page.getByRole('button', { name: 'Tuesday 5 August' }).click();
  await page.getByRole('button', { name: 'Tuesday 5 August' }).click();
  await page.getByRole('button', { name: 'Tuesday 5 August' }).click();
  await page.getByRole('button', { name: 'Friday 8 August' }).click();
  await page.getByRole('button', { name: 'Done' }).click();
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('button', { name: 'Search' }).click();
});