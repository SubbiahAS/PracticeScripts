import {test, expect, chromium} from '@playwright/test'

test('Handle Pages/Windows', async() => {

    let browser = await chromium.launch()
    let context = await browser.newContext()

    let page1 = await context.newPage()
    let page2 = await context.newPage()

    let allPages = await context.pages()
    console.log("Number of pages created:", allPages.length);
    
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page1).toHaveTitle("OrangeHRM")

    await page2.goto("https://www.orangehrm.com/")
    await expect(page2).toHaveTitle("OrangeHRM: All in One HR Software for Businesses | OrangeHRM")
})

test('Handle Multiple Pages/Windows', async() => {

    let browser = await chromium.launch()
    let context = await browser.newContext()

    let page1 = await context.newPage()
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page1).toHaveTitle("OrangeHRM")

    let pagePromise = context.waitForEvent('page')

    await page1.locator("//a[normalize-space()='OrangeHRM, Inc']").click()

    let newPage = await pagePromise
    await expect(newPage).toHaveTitle("OrangeHRM: All in One HR Software for Businesses | OrangeHRM")

    await page1.waitForTimeout(2000)
    await newPage.waitForTimeout(2000)

    await browser.close()
})