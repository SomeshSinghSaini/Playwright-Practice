import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Dpremmierin%26oq%3Dpremmierin%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDMzMzZqMGo0qAIAsAIB%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3Dqb6QaLShIbCP4-EPsc3RgQY&q=EhAkBQIBxBzADLVpgtJeeb32GKr9wsQGIjBk_sxsaXN34fZvq-axRqdDc7vWpDsQdxoV4Hjr5W_QihdF6R-inXwE9tDpAFyF4mwyAVJaAUM');
  await page.locator('iframe[name="a-m3jcctg41if3"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
  await page.locator('iframe[name="a-m3jcctg41if3"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
});