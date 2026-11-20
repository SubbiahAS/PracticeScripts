// Referrence: https://playwright.dev/docs/input#upload-files

import {test, expect} from '@playwright/test'

test('Single File', async ({page}) => {

    await page.goto("https://www.foundit.in/")

    await page.waitForSelector(".mqfihd-upload")
    await page.locator(".mqfihd-upload").click()

    await page.locator("#file-upload").setInputFiles("tests/UploadFiles/SubbiahAS.pdf")

    await page.waitForTimeout(2000)
})

test('Multiple Files', async ({page}) => {

    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")

    // To attach the files
    await page.locator('#filesToUpload').setInputFiles(['tests/UploadFiles/SubbiahAS.pdf','tests/UploadFiles/SubbiahAS1.pdf'])

    await page.waitForTimeout(2000)

    // To check the attached files
    await expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('SubbiahAS.pdf')
    await expect(await page.locator('#fileList li:nth-child(2)')).toHaveText('SubbiahAS1.pdf')

    await page.waitForTimeout(2000)

    // To remove the attached files
    await page.locator("#filesToUpload").setInputFiles([])

    // To check the empty message
    await expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('No Files Selected')

    await page.waitForTimeout(2000)
})


// test.only('Linkedin', async ({page}) => {

//     await page.goto('https://www.linkedin.com/feed/')
//     await page.locator("li-icon[type='job'] svg").click()
//     await page.locator("a[id='ember262'] strong").click()
//     await page.locator("div[class='display-flex'] div[class='jobs-s-apply jobs-s-apply--fadein inline-flex mr2'] span[class='artdeco-button__text']").click()
// })