import{test,expect} from '@playwright/test'

// test('Login', async({page}) => {
//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

//     await page.locator("//input[@name='username']").fill('Admin')
//     await page.getByPlaceholder('Password').fill('admin123')
//     await page.locator("//button[normalize-space()='Login']").click()

//     await page.locator("//a[@class='oxd-main-menu-item active']//span[1]").click()
//     await page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']").fill('Subbiah')

//     await page.locator("//input[@placeholder='Type for hints...']").fill("Subbiah A S")
//     await page.locator("//div[contains(text(),'-- Select --')]").selectOption('Enabled')

//     await page.locator("//button[normalize-space()='Search']").click()
//     await page.waitForTimeout(3000)
// })

test ('Upload', async({page}) => {
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")

    await page.locator("//input[@id='filesToUpload']").setInputFiles(['tests/UploadFiles/SubbiahAS.pdf','tests/UploadFiles/SubbiahAS1.pdf'])

    await page.waitForTimeout(2000)

    await page.locator("//input[@id='filesToUpload']").setInputFiles([])
     await page.waitForTimeout(2000)
})