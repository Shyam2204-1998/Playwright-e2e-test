exports.HomePage= class HomePage{

    constructor(page){
        this.page=page;
        this.loginLink='text=Log in'
        this.searchResult='#small-searchterms'
        this.searchicon='input[value="Search"]'
    

    }

    async login_navigation()
    {
        await this.page.locator(this.loginLink).click();

    }

    async search(product)
    {
        await this.page.locator(this.searchResult).fill(product);
        await this.page.locator(this.searchicon).click();
    }
    }

