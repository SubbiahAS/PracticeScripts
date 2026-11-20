import {test, expect} from '@playwright/test'

test('Locators', async ({page})=>{

    await page.goto('https://demoblaze.com/')

    // click on Login button - Property
    await page.locator ('id=login2').click()
    // await page.click('id=login2')
    
    // provide username - CSS
    await page.locator ('#loginusername').fill('pavanol')
    // await page.type ('#loginusername','pavanol')
    // await page.fill('#loginusername','pavanol')

    // provide password - CSS
    await page.fill("input[id='loginpassword']",'test@123')

    // Click on Login button - Xpath
    await page.click("//button[normalize-space()='Log in']")

    // Verify Logout link is available - Xpath
    const logoutLink = await page.locator ("//a[@id='logout2']")
    await expect(logoutLink).toBeVisible();
    // await expect(await page.locator ("//a[@id='logout2']")).toBeVisible()   // Another method

    await page.close()

})
