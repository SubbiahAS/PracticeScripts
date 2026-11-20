import {test, expect} from '@playwright/test'

test('Keyboard Action', async ({page}) => {

    await page.goto("https://gotranscript.com/text-compare")

    // await page.locator("textarea[placeholder='Paste one version of the text here.']").fill("Hello world")
    await page.type("textarea[placeholder='Paste one version of the text here.']","Hello world")   // Another Method

    // ctrl + A
    await page.keyboard.press("Control+A")

    // ctrl + C
    await page.keyboard.press("Control+C")

    // Tab
    await page.keyboard.down("Tab")   //down fn used to press the "Tab" key
    await page.keyboard.up("Tab")     //up fn used to release the "Tab" key (This code is optional not necessary)

    // ctrl + V
    await page.keyboard.press("Control+V")

    await page.waitForTimeout(2000)
})