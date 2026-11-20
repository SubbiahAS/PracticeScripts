import {test, expect} from '@playwright/test'

test('Assertions', async ({page}) =>{
    // Open app
    await page.goto('https://demo.nopcommerce.com/register')

    // expect(page).toHaveURL - Check the url
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register')
    await expect(page).not.toHaveURL('https://demo.nopcommerce.co')

    // expect(page).toHaveTitle - To check the Title
    await expect(page).toHaveTitle('nopCommerce demo store. Register')

    // expect(locator).toBeVisible() - check the Element is visible
    // const logoElement = await page.locator("img[alt='nopCommerce demo store']")  // CSS is used as a locator
    const logoElement = await page.locator('.header-logo')  // Class is used as a locator
    await expect(logoElement).toBeVisible()

    // expect(locator).toBeEnabled() - check the control is enabled
    const searchBox = await page.locator('#small-searchterms')
    await expect(searchBox).toBeEnabled()

    // expect(locator).toBeChecked() - check the Radio/Checkbox is checked

    // Radio Button
    // await page.getByRole('radio', { name: 'Male', exact: true }).check();  //To click the radio button
    const radioButtonMale = await page.locator('#gender-male')
    await radioButtonMale.click()   //To click the radio button (await key is optional)
    await expect(radioButtonMale).toBeChecked()
    // await page.waitForTimeout(3000)

    // Checkbox
    // const NewsCheckbox = await page.locator('#Newsletter')
    const NewsCheckbox = await page.locator('#NewsLetterSubscriptions_0__IsActive')
    await expect(NewsCheckbox).toBeChecked()

    // expect(locator).toHaveAttribute() - check the element has Attribute. Eg:"Type" attribute have the value "Submit" in code
    const registerButton = await page.locator('#register-button')
    await expect(registerButton).toHaveAttribute('type','submit')
    // await expect(registerButton).toHaveAttribute('name','register-button')
    // await expect(registerButton).toHaveAttribute('id','register-button')

    // expect(locator).toHaveText() - Element matches Text (Full Text)
    await expect(await page.locator("div[class='page-title'] h1")).toHaveText('Register') //This method used instead of Variable
    // await expect(await page.locator("#register-button")).toHaveText('Register') //CSS is used as a locator
    
    // expect(locator).toContainText() - Element contains Text (Partial Text)
    await expect(await page.locator("div[class='page-title'] h1")).toContainText('Reg')

    // expect(locator).toHaveValue(value) - Input has a value
    const emailInput = await page.locator('#Email')
    await emailInput.fill('test@demo.com')
    await expect(emailInput).toHaveValue('test@demo.com')

    // // expect(locator).toHaveCount() - List of elements has given Length
    // const options = await page.locator('select[name="DateOfBirthMonth"] option') //--> This field now not available in application 
    // await expect(options).toHaveCount(13)

    let optn = await page.locator("//body[1]/div[6]/div[2]/ul[1]/li[1]/ul[1]")
    console.log("Print:",await optn.textContent());
    await expect(optn).toHaveCount(1)
    await expect(optn).not.toHaveCount(3)
    
})


// expect(locator).toBeDisabled() - check the element is Disabled
// expect(locator).not.toHaveText() - Element not to matches Text ((.not.) is applicable for all the assertions)