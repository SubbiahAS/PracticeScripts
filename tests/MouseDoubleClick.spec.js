import {test, expect} from '@playwright/test'

test('Mouse Double Click', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    let btnCopy = await page.locator("//button[normalize-space()='Copy Text']")  // Xpath is used as a locator
    // let btnCopy = await page.locator("button[ondblclick='myFunction1()']")    // CSS is used as a locator

    // Double click
    await btnCopy.dblclick()

    let f2 = await page.locator("#field2")
    await expect(f2).toHaveValue("Hello World!")

    await page.waitForTimeout(2000)
})