import {test, expect} from '@playwright/test'

test('Alert with Ok', async({page}) =>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    // Enabling dialog window handler
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()  // close by using OK button
    })

    await page.click("//button[@id='alertBtn']")

    await page.waitForTimeout(2000)
})


test('Confirmation dialog-Alert with Ok and Cancel', async({page}) =>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    // Enabling dialog window handler
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!')
        await dialog.accept()  // close by using OK button
        // await dialog.dismiss   // close by using Cancel button
    })

    await page.click("//button[@id='confirmBtn']")
    // await page.locator("//button[@id='confirmBtn']").click()

    await expect(await page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')
    // await expect(page.locator('//*[@id="demo"]')).toHaveText('You pressed OK!')

    await page.waitForTimeout(2000)
})


test('Prompt Dialog', async({page}) =>{
    await page.goto('https://testautomationpractice.blogspot.com/')

     // Enabling dialog window handler
     page.on('dialog', async dialog =>{
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain('Harry Potter')
        await dialog.accept('Subbiah')  // close by using OK button
     })

     await page.click("//button[@id='promptBtn']")

     await expect(await page.locator("//p[@id='demo']")).toHaveText('Hello Subbiah! How are you today?')

      await page.waitForTimeout(2000)
})