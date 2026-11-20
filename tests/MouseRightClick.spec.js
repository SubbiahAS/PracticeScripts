import {test, expect} from '@playwright/test'

test('Mouse Right Click', async ({page}) => {

    await page.goto("http://swisnl.github.io/jquery-contextMenu/demo.html")

    let button = await page.locator("//span[normalize-space()='right click me']")

    // Right click action
    await button.click({button: "right"})

    await page.waitForTimeout(2000)
})