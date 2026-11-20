import {test, expect} from '@playwright/test'

test('Drag and Drop', async ({page}) => {

    await page.goto("http://www.dhlmgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html")

    let rome = await page.locator("#box6")
    let italy = await page.locator("#box106")

    // Approach 1
    await rome.hover()
    await page.mouse.down()

    await italy.hover()
    await page.mouse.up()

    // Approach 2
    await rome.dragTo(italy)

    // Washington to US
    const Washington = await page.locator("box3")
    const usa = await page.locator("box103")

    await Washington.dragTo(usa)

    await page.waitForTimeout(2000)
})