import {test, expect} from '@playwright/test'

test("Shopping", async ({page}) => {
    await page.goto("https://www.saucedemo.com/")

    // Login
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()

    // Shopping Cart

    await page.locator('.product_sort_container').click()
    await page.locator('.product_sort_container').selectOption('Price (low to high)')

    await page.locator("//div[normalize-space()='Sauce Labs Onesie']").click()
    await page.locator('#add-to-cart').click()

    await page.locator('.shopping_cart_link').click()
    let itemName = await page.locator('.inventory_item_name')
    await expect(itemName).toBeVisible()

    // Checkout
    await page.locator('#checkout').click()
    await page.locator('#first-name').fill('Subbiah')
    await page.locator('#last-name').fill('A S')
    await page.locator('#postal-code').fill('627010')
    await page.locator('#continue').click()
    await page.locator('#finish').click()

    let logo = await page.getByAltText('Pony Express')
    await expect(logo).toBeVisible()

    let header = await page.locator('.complete-header')
    await expect(header).toBeVisible('Thank you for your order!')

    let message = await page.locator('.complete-text')
    await expect(message).toBeVisible('Your order has been dispatched, and will arrive just as fast as the pony can get there!')

    await page.locator('#back-to-products').click()

    await page.waitForTimeout(2000)
})