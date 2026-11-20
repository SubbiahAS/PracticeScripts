import {test, expect} from '@playwright/test'

test('Mouse Hover', async ({page}) => {

    await page.goto("https://demo.opencart.com/")
    // await page.goto("")

    // let desktops = await page.locator('//a[normalize-space()="Desktops"]')   // Single quotes inside double quotes
    let desktops = await page.locator("//a[normalize-space()='Desktops']")
    let macBook = await page.locator("//a[normalize-space()='Mac (1)']")

    // Mouse hover
    await desktops.hover()
    await macBook.hover()

    await page.waitForTimeout(2000)
})