import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.locator('body').click();
  await page.goto('https://www.quiklyz.com/');
  await page.locator('.fg-line-form > div > div > .Chennai > div').first().click();
  await page.getByRole('button', { name: 'close dialog' }).click();
  await page.getByRole('link', { name: 'Find Cars' }).click();
  await page.getByLabel('', { exact: true }).click();
  await page.getByText('Kia Carens Clavis').click();
  await page.getByRole('button', { name: 'Flexi Advantage' }).click();
  await page.locator('ol a').nth(1).click();
  await page.locator('ol a').nth(2).click();
  await page.locator('ol a').nth(4).click();
  await page.locator('#mat-tab-group-2-label-1').getByText('Colours').click();
  await page.locator('.list-inline > li:nth-child(2) > a').click();
  await page.locator('li:nth-child(3) > a').click();
  await page.locator('li:nth-child(4) > a').click();
  await page.locator('li:nth-child(5) > a').click();
  await page.locator('li:nth-child(6) > a').click();
  await page.getByRole('link', { name: 'Corporate Employee' }).click();
});

