import {test, expect} from '@playwright/test'
import { log } from 'console'

test('Handle Dropdowns', async ({page}) =>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    // Select multiple options from multi select dropdown
    await page.locator('#colors').selectOption(['Blue','Red','Green'])
    // await page.selectOption('#colors',['Blue','Red','Green'])        //Another method

    // Assertions
    // 1) Check number of options in dropdown
    const options = await page.locator('#colors option')
    await expect(options).toHaveCount(7)
    
    // Another method to print the log
    const options0 = await page.locator('#colors').textContent()
    console.log(options0);

    // 2) Check number of options in dropdown using JS array
    const options1 = await page.$$('#colors option')
    await expect(options1.length).toBe(7)
    console.log("Number of options:",options1.length);
    
    // 3) Check presence of value in the dropdown
    let content = await page.locator('#colors').textContent()
    await expect(content.includes('Blue')).toBeTruthy()
    await expect(content.includes('Black')).toBeFalsy()

    await page.waitForTimeout(1000)
})