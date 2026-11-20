import {test, expect} from '@playwright/test'

test('LocateMultipleElements', async ({page})=>{

    await page.goto('https://demoblaze.com/')

    // // To capture the links in the page
    // const links = await page.$$('a')

    // for(const link of links)
    // {
    //     const linkText = await link.textContent()
    //     console.log(linkText);
        
    // }


    // Locate all the products display on home page
    await page.waitForSelector("//div[@id='tbodyid']//h4/a")
    
    const products = await page.$$("//div[@id='tbodyid']//h4/a")
    for(const product of products){
       const prodName = await product.textContent()
       console.log(prodName);
    }
})