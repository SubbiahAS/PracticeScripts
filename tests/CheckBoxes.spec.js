import {test, expect} from '@playwright/test'

test('Handle Checkboxes', async ({page})=>{
    // await page.goto('https://itera-qa.azurewebsites.net/home/automation')
    await page.goto('https://testautomationpractice.blogspot.com/')

    // Single Checkboxes
    await page.locator("//input[@id='monday' and @type='checkbox']").check()
    // await page.check("//input[@id='monday' and @type='checkbox']")    ----> Another method of code
    // await page.locator("//input[@id='monday']").check() // Xpath is used as locator
    // await page.locator("#monday").check()  // CSS is used as locator

    await expect(await page.locator("//input[@id='monday' and @type='checkbox']")).toBeChecked()

    let checkBox = await page.locator("//input[@id='monday' and @type='checkbox']")  //----> Another method of code
    await expect(checkBox).toBeChecked                                               //----> Another method of code

    await expect(await page.locator("//input[@id='monday' and @type='checkbox']").isChecked()).toBeTruthy()
    await expect(await page.locator("//input[@id='sunday' and @type='checkbox']").isChecked()).toBeFalsy()

   // Multiple Checkboxes
   const checkBoxLocators = [
    "//input[@id='sunday' and @type='checkbox']",
    "//input[@id='monday' and @type='checkbox']",
    "//input[@id='saturday' and @type='checkbox']"
   ] 

   // Select multiple checkboxes
   for(const locator of checkBoxLocators)
   {
    await page.locator(locator).check()
   }

   // Unselect multiple checkboxes which are already selected
   for(const locator of checkBoxLocators)
   {
    if (await page.locator(locator).isChecked())
    {
        await page.locator(locator).uncheck()
    }
   }

// // Another method
//    for(const locator of checkBoxLocators)
//    {
//     if (await page.locator(locator).isChecked())
//         await page.locator(locator).uncheck()
//    }
})
