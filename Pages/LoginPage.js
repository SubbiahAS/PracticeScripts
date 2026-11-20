exports.LoginPage = class LoginPage{

    constructor(page){
        this.page = page
        this.loginLink = "#login2"
        this.userNameInput = "#loginusername"
        this.passowrdInput = "#loginpassword"
        this.loginButton = "button[onclick='logIn()']"
    }

    async gotoLoginPage() {
        await this.page.goto('https://demoblaze.com/')
    }

    async login(username, password){
        await this.page.locator(this.loginLink).click()
        await this.page.locator(this.userNameInput).fill(username)
        await this.page.locator(this.passowrdInput).fill(password)
        await this.page.locator(this.loginButton).click()
    }
}