import {test, expect} from '@playwright/test'

test('Date Picker', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.fill('#datepicker','08/14/2025')
    // await page.fill("//input[@id='datepicker']",'08/14/2025')   // Another method using Xpath
    // await page.locator("//input[@id='datepicker']").fill('14/08/2025')  // Another method


    // Date Picker
    let year = "2023"
    let month = "August"
    let date = "13"

    await page.click("#datepicker")  // To click & open the date picker

    while(true)
    {
        const currentYear = await page.locator(".ui-datepicker-year").textContent()
        const currentMonth = await page.locator(".ui-datepicker-month").textContent()

        if(currentYear == year && currentMonth == month)
        {
            break
        }

        await page.locator("a[title='Prev']").click() // To click the Previous icon in the calender
        // await page.locator("a[title='Next']").click() // To click the Next icon in the calender
    }

    // // Date selection using loop
    // const dates = await page.$$(".ui-state-default.ui-state-active.ui-state-hover")
    // // const dates = await page.$$("//a[@class='ui-state-default']")    //  Option 2
    // // const dates = await page.$$(".ui-state-default.ui-state-hover")  // Option 3
    
    // for(let dt of dates)
    // {
    //     if(await dt.textContent() == date)
    //     {
    //         await dt.click()
    //         break
    //     }
    // }


    // Date selection without loop
    await page.locator(`//a[normalize-space()='${date}']`).click()
    // await page.click(`//a[normalize-space()='${date}']`)   // Another option
    // await page.click("//a[normalize-space()='11']")        // Another option

    await page.waitForTimeout(2000)
})