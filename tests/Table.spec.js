import {test, expect} from '@playwright/test'

test('Handling table', async ({page}) =>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    const table= await page.locator('#productTable')   // Using locator as Rel CSS
    // const table= await page.locator("//table[@id='productTable']")  // Using Rel Xpath as a locator

    // 1) Total number of rows and columns
    const columns = await table.locator('thead tr th')
    console.log("Number of columns:", await columns.count());
    await expect.soft(await columns.count()).toBe(4)

    const rows = await table.locator('tbody tr')
    console.log("Number of Rows:", await rows.count());
    await expect.soft(await rows.count()).toBe(5)

    // // 2) Select the checkbox for specific option
    // const matchedRow= rows.filter({
    //     // has: page.locator('td'),   // Using tag in code as a locator
    //     has: page.locator("//td[normalize-space()='2']"),  // Using Rel Xpath as a locator
    //     hasText: 'Laptop'
    // })
    // await matchedRow.locator('input').check()

    // 3) Select multiple checkbox by reusable function
    await selectProduct(rows, page, 'Laptop')
    await selectProduct(rows, page, 'Smartwatch')
    await selectProduct(rows, page, 'Smartphone')

    // // 4) Print all product details using loop
    // for(let i=0; i< await rows.count(); i++)
    //     {
    //     const row = rows.nth(i)
    //     const tds = row.locator('td')

    //     for(let j=0; j< await tds.count()-1; j++)
    //     {
    //         console.log(await tds.nth(j).textContent());
    //     }
    // }

    // 5) Read data from all the pages in the table
    const pages = await page.locator('#pagination li a')        // ID is used as a locator
    // const pages = await page.locator('.pagination li a')     // Class is used as a locator
    console.log("Number of pages:", await pages.count());

    for(let p=0; p< await pages.count(); p++)
    {
        if(p>0)
        {
            await pages.nth(p).click()
        }

        for(let i=0; i< await rows.count(); i++)
        {
        const row = rows.nth(i)
        const tds = row.locator('td')

        for(let j=0; j< await tds.count()-1; j++)
        {
            console.log(await tds.nth(j).textContent());
        }
        }

        // await page.waitForTimeout(2000)
    }

    // await page.waitForTimeout(2000)
})


// The below code is related to the no 3
async function selectProduct(rows, page, name)
{
      const matchedRow= rows.filter({
        has: page.locator('td'),   // Using tag in code as a locator
        hasText: name
    }) 
    await matchedRow.locator('input').check()
    
}