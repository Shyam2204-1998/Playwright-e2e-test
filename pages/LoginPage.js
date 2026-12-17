require('dotenv').config();
exports.LoginPage= class LoginPage{

    constructor(page){
        this.page=page;
        this.email='#Email'
        this.pwd='#Password'
        this.loginCTA='input[value="Log in"]'
    }

    async login(email,pwd)
    {
        await this.page.locator(this.email).fill(email);
        await this.page.locator(this.pwd).fill(pwd);
        await this.page.locator(this.loginCTA).click();
    }

}