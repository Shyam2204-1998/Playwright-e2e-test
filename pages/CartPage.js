exports.CartPage = class CartPage {

    constructor(page) {
        this.page = page;

        // Initialize locators
        this.addToCartButton = page.locator('#add-to-cart-button-31');
        this.shoppingCartLink = page.locator('//a[normalize-space()="shopping cart"]')
        this.termsOfService = page.locator('#termsofservice');
        this.checkoutButton = page.locator('#checkout');
    }

    async openCart() {
        await this.addToCartButton.click();
        await this.shoppingCartLink.click();
    }

    async proceedToCheckout() {
        await this.termsOfService.check();
        await this.checkoutButton.click();
    }
};