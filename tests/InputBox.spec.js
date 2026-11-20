import {test, expect} from '@playwright/test'

test('handle inputbox', async ({page}) => {
    await page.goto('https://demo.nopcommerce.com/register')

    // InputBox - First name
    await expect (await page.locator('#FirstName')).toBeVisible()
    await expect (await page.locator('#FirstName')).toBeEmpty()
    await expect (await page.locator('#FirstName')).toBeEditable()
    await expect (await page.locator('#FirstName')).toBeEnabled()

    await expect(await page.locator('//*[@id="main"]/div/div/div/div[2]/form/div[1]/div[2]/div[2]/span[1]')).toBeVisible()

    await page.locator('#FirstName').fill('Subash')
    // await page.fill('#FirstName', 'Subash')    ----> Another method of code

    await page.waitForTimeout(5000)  //To pause the code

})