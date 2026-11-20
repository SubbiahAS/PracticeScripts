import {test, expect} from '@playwright/test'

test('Handle DropDowns', async ({page}) =>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    // Multiple ways to select option from the Dropdown
    await page.locator('#country').selectOption({label:'India'})  //By using Label or Visible text
    await page.locator('#country').selectOption('India')  //By using Visible text
    await page.locator('#country').selectOption({value:'uk'})  //By using Value
    await page.locator('#country').selectOption({index:1})  //By using index (0,1,2,3,4)
    await page.selectOption('#country','India')  //Another method

    // Assertions
    // 1) Check number of options in dropdown - Approach 1
    const options = await page.locator('#country option')
    await expect(options).toHaveCount(10)

    await expect(await page.locator('#country option')).toHaveCount(10)  //Another method 

    // 2) Check number of options in dropdown - Approach 2
    const options1 = await page.$$('#country option')
    await expect(options1.length).toBe(10)
    console.log("Number of Options:", options1.length);

    // 3) Check presence of value in the Dropdown - Approach 1
    const content = await page.locator('#country').textContent()
    await expect(content.includes('India')).toBeTruthy

    // 4) Check presence of value in the Dropdown - Approach 2 - Using looping
    let contents1 = await page.$$('#country option')

  //Loop method 1
    // for(let contents of contents1)
    // {
    //   console.log(await contents.textContent());
    // }

  //Loop method 2
  let status = false

     for(let contents of contents1)
    {
      console.log(await contents.textContent());
      let value = await contents.textContent()
      if(value.includes('France'))
      {
        status=true
        break;
      }
    }
    
    await expect(status).toBeTruthy()
    console.log("Status is:",status);

  // 5) Check presence of value in the Dropdown - Approach 2 - Using looping
    const contents2 = await page.$$('#country option')

     for(let conts of contents2)
    {
      let values = await conts.textContent()
      if(values.includes('France'))
      {
        await page.locator('#country').selectOption('France')
        break;
      }
    }
    
    await page.waitForTimeout(2000)
})