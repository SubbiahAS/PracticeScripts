exports.HomePage = class HomePage{

    constructor(page) {
        this.page = page
        this.productList = '//*[@id="tbodyid"]/div/div/div/h4/a'
        // this.addtoCartBtn = '//*[@id="tbodyid"]/div[2]/div/a'
        this.addtoCartBtn = "//a[normalize-space()='Add to cart']"
        this.cart = '#cartur'
    }

    async addProductToCart(productName) {
        let productList = await this.page.$$(this.productList)
        for (let product of productList) {
            if(productName === await product.textContent()){
                await product.click()
                break
            }
        }

        await this.page.on('dialog', async dialog => {
            if(dialog.message().includes('added'))
            {
                await dialog.accept()
            }
        })
        await this.page.locator(this.addtoCartBtn).click()
    }

    async gotoCart(){
        await this.page.locator(this.cart).click()
    }
}