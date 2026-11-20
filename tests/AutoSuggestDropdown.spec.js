import {test, expect} from '@playwright/test'

test('Auto Suggest Dropdown', async({page})=>{

    await page.goto('https://www.redbus.in/')

    await page.locator('#src').fill('Delhi')
    await page.waitForSelector("//li[contains(@class,'sc-iwsKbI')]/div/text[1]")

    let fromCityOptions = await page.$$("//li[contains(@class,'sc-iwsKbI')]/div/text[1]")

    for(let option of fromCityOptions){
        const value = await option.textContent()
        // console.log(value);

        if(value.includes('Anand Vihar')){

            await option.click()
            break
        }
    }

    await page.waitForTimeout(3000)

})


// import { test, expect } from '@playwright/test';

// test('Auto Suggest Dropdown', async ({ page }) => {
//   await page.goto('https://www.redbus.in/');

//   // Wait for the input field to be visible
//   await page.waitForSelector("div[class='inputAndSwapWrapper___f20127'] div[class='srcDest___1cb25f']");
//   await page.locator("div[class='inputAndSwapWrapper___f20127'] div[class='srcDest___1cb25f']").fill('Delhi');

//   // Wait for auto-suggest dropdown to appear
//   await page.waitForSelector("//li[contains(@class,'sc-iwsKbI')]");

//   // Get all the suggestion options
//   const fromCityOptions = await page.$$("xpath=//li[contains(@class,'sc-iwsKbI')]/div");

//   for (const option of fromCityOptions) {
//     const value = await option.textContent();
//     console.log(value?.trim());
//   }

//   await page.waitForTimeout(3000);
// });