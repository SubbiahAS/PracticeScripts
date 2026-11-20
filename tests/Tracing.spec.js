import {test, expect} from '@playwright/test'

test('Record Video', async ({page}) => {
    await page.goto('https://demoblaze.com/')
    
    // Login
    await page.locator("#login2").click()
    await page.locator("#loginusername").fill("pavanol")
    await page.locator("#loginpassword").fill("test@123")
    await page.locator("button[onclick='logIn()']").click()
    await expect(await page.locator('#logout')).toBeVisible()

})

// npx playwright show-trace test-results\Tracing-Record-Video-chromium\trace.zip  // Command to run the Trace