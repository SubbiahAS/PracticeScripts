import {test, expect} from '@playwright/test'

test('Bootstrap Dropdown', async ({page}) =>{

    await page.goto('https://www.jquery-az.com/boots/demo.php?ex=63.0_2')

    await page.locator('.multiselect').click()

    // 1)
    let options = await page.locator('ul>li label input')
    await page.expect(options).toHaveCount(11)

    // 2)
    let options1 = await page.$$('ul>li label input')
    await page.expect(options1.length).toBe(11)

    // Select options from dropdown
    const options2 = await page.$$('ul>li label')

    for (let option of options2){
        const value = await option.textContent()
        // const value = await option.innerText()  // Another method
        console.log("Value is:", value);

        if(value.includes('Angular') || value.includes('Java')){
            await option.click()
        }
    }

    // Unselect options (Note: In this case HTML and CSS are selected by default)
    const options3 = await page.$$('ul>li label')
    
    for (let option1 of options3){
        const value = await option1.textContent()
        console.log("Value is:", value);

        if(value.includes('HTML') || value.includes('CSS')){
            await option1.click()
        }
    }
})