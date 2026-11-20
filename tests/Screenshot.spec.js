import {test, expect} from '@playwright/test'

test('Page screenshot', async ({page}) => {
    await page.goto("https://demoblaze.com/")
    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'HomePage.png'})

})

test('Full Page screenshot', async ({page}) => {
    await page.goto("https://demoblaze.com/")
    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'FullPage.png',fullPage:true})

})

test.only('Specific Element screenshot', async ({page}) => {
    await page.goto("https://demoblaze.com/")
    // Screenshot for specific image
    await page.locator('//*[@id="tbodyid"]/div[1]/div/a/img').screenshot({path:'tests/Screenshots/'+Date.now()+'Samsung.png'})
    // Screenshot for the specific Card
    await page.locator('//*[@id="tbodyid"]/div[1]').screenshot({path:'tests/Screenshots/'+Date.now()+'Samsung1.png'})

})