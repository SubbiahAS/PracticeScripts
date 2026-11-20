import {test, expect} from '@playwright/test'

test("Testing", async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const table= await page.locator('#productTable')   // Using locator as Rel CSS
    // const table= await page.locator("//table[@id='productTable']")  // Using Rel Xpath as a locator

    // 1) Total number of rows and columns
    const columns = await table.locator('thead tr th')
    console.log("Number of columns:", await columns.count());
    await expect.soft(await columns.count()).toBe(4)

    const rows = await table.locator('tbody tr')
    console.log("Number of Rows:", await rows.count());
    await expect.soft(await rows.count()).toBe(5)

    // 2) Select the checkbox for specific option
    const matchedRow= rows.filter({
        // has: page.locator('td'),   // Using tag in code as a locator
        has: page.locator("//td[normalize-space()='2']"),  // Using Rel Xpath as a locator
        hasText: 'Laptop'
    })
    await matchedRow.locator('input').check()

    await page.waitForTimeout(2000)
})