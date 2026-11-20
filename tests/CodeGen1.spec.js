import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Contact' }).click();
  await page.getByLabel('New message').locator('form div').filter({ hasText: 'Contact Email:' }).click();
  await page.locator('#recipient-email').click();
  await page.locator('#recipient-email').fill('test@gmail.com');
  await page.getByRole('textbox', { name: 'Contact Email: Contact Name:' }).click();
  await page.getByRole('textbox', { name: 'Contact Email: Contact Name:' }).fill('test');
  await page.getByRole('textbox', { name: 'Message:' }).click();
  await page.getByRole('textbox', { name: 'Message:' }).fill('Nothing');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Send message' }).click();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('pavanol');
  await page.getByLabel('Log in').getByText('Password:').click();
  await page.locator('#loginpassword').click();
  await page.getByLabel('Log in').getByText('Username:').click();
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Welcome pavanol' }).click();
  await page.locator('#carouselExampleIndicators').getByRole('button', { name: 'Previous' }).click();
  await page.getByRole('link', { name: 'Phones' }).click();
  await page.getByRole('link', { name: 'CATEGORIES' }).click();
  await page.locator('#next2').click();
  await page.locator('#prev2').click();
  await page.getByRole('heading', { name: 'PRODUCT STORE' }).click();
});