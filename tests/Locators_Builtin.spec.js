import {test, expect} from '@playwright/test'

test('Built-inLocators', async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    // await page.goto('https://auth.openai.com/log-in')   

    // page.getByAltText() - to locate an element, usually image, by its text alternative.
    // const logo= await page.locator("img[alt='company-branding']")  // Used by CSS locator
    const logo= await page.getByAltText('company-branding')
    await expect(logo).toBeVisible()

    // page.getByPlaceholder() - to locate an input by placeholder.
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')
    // await page.getByPlaceholder('Email address')
    // await page.getByPlaceholder('Password')
    
    // page.getByRole() - to locate by explicit and implicit accessibility attributes.
    await page.getByRole('button', {type: 'submit'}).click()
    // await page.getByRole('button', {type: 'submit'})

    // page.getByText() - to locate by text content.
    const name= await page.locator("//p[@class='oxd-userdropdown-name']").textContent()
    await expect(await page.getByText(name)).toBeVisible()

    // Another Method 2
    // const name= await page.locator("//p[@class='oxd-userdropdown-name']").textContent()
    // const names= await page.getByText(name)
    // await expect(names).toBeVisible()

    // await expect(await page.getByText('First Name Last Name')).toBeVisible()  // Another method 3
    // await expect(await page.getByText('Test User')).toBeVisible()

    await page.waitForTimeout(5000)
})


// page.getByLabel() to locate a form control by associated label's text.
// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).