import {test, expect} from '@playwright/test'

test('handle radio button', async ({page})=>{
    await page.goto('https://demo.nopcommerce.com/register')

    // Radio Button
    await page.locator('#gender-male').check()
    // await page.check('#gender-male')    ----> Another method of code
    await expect(await page.locator('#gender-male')).toBeChecked()
    await expect(await page.locator('#gender-male').isChecked()).toBeTruthy()  //----> Another method of code is used
   
    const radioCheck = await page.locator('#gender-male')    //----> Another method of code is used
    await expect(radioCheck).toBeChecked()

    await expect(await page.locator('#gender-female').isChecked()).toBeFalsy()

    // Check Box
    await page.locator('#Newsletter').click()
    await expect.soft(await page.locator('#Newsletter').isChecked()).toBeFalsy()

    await page.locator('#Newsletter').click()
    await expect.soft(await page.locator('#Newsletter').isChecked()).toBeTruthy()

    await page.waitForTimeout(3000)  //To pause the code 
})