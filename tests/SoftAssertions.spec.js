import {test, expect} from '@playwright/test'

test('SoftAssertions', async({page}) =>{

    await page.goto('https://demoblaze.com/')

    // Hard Assertions
    await expect(page).toHaveTitle('STORE')
    await expect(page).toHaveURL('https://demoblaze.com/')

    const navBar = await page.locator('#nava')
    await expect(navBar).toBeVisible

    const navBar1 = await page.locator('.navBar-brand')
    await expect(navBar1).toBeVisible

    await expect(page.locator('#nava')).toBeVisible()

    // Soft Assertions
    await expect.soft(page).toHaveTitle('STORE')    // The entered value is invalid to test the soft assertion 
    await expect.soft(page).toHaveURL('https://demoblaze.com/')

    const navBar2 = await page.locator('#nava')
    await expect.soft(navBar2).toBeVisible

    const navBar3 = await page.locator('.navBar-brand')
    await expect.soft(navBar3).toBeVisible

    await expect.soft(page.locator('#nava')).toBeVisible()

})